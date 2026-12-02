package com.ark.architecture

import com.tngtech.archunit.base.DescribedPredicate
import com.tngtech.archunit.core.domain.JavaClass
import com.tngtech.archunit.core.domain.JavaConstructorCall
import com.tngtech.archunit.core.domain.JavaField
import com.tngtech.archunit.core.domain.JavaModifier
import com.tngtech.archunit.core.importer.ImportOption
import com.tngtech.archunit.junit.AnalyzeClasses
import com.tngtech.archunit.junit.ArchTest
import com.tngtech.archunit.lang.ArchCondition
import com.tngtech.archunit.lang.ArchRule
import com.tngtech.archunit.lang.ConditionEvents
import com.tngtech.archunit.lang.SimpleConditionEvent
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.classes
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.fields
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.methods
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noMethods

/**
 * Spring-specific conventions: where configuration / advice may live, how errors are raised, and how beans get
 * their dependencies. See ARCHITECTURE_CONVENTIONS.md (chapters 4-1 .. 4-3).
 */
@AnalyzeClasses(packages = ["com.ark"], importOptions = [ImportOption.DoNotIncludeTests::class, ProductionModulesOnly::class])
class SpringConventionsTest {
    // ---------------------------------------------------------------- 1. annotation placement

    // `@SpringBootApplication` (ArkApplication in `com.ark`) is meta-annotated with `@Configuration`, but ArchUnit's
    // `areAnnotatedWith` only looks at directly present annotations, so the bootstrap class needs no explicit
    // exception: it is a launcher, not a hand-written configuration class.
    @ArchTest
    val configurationClassesLiveInConfigPackages: ArchRule =
        classes()
            .that()
            .areAnnotatedWith(CONFIGURATION)
            .should()
            .resideInAPackage("..config..")
            .because("bean wiring belongs in config packages (com.ark.<feature>.config, com.ark.clients.config)")

    @ArchTest
    val beanMethodsLiveInConfigPackages: ArchRule =
        methods()
            .that()
            .areAnnotatedWith(BEAN)
            .should()
            .beDeclaredInClassesThat()
            .resideInAPackage("..config..")
            .because("@Bean factory methods belong in config packages")

    @ArchTest
    val controllerAdviceLivesInUi: ArchRule =
        classes()
            .that()
            .areAnnotatedWith("org.springframework.web.bind.annotation.ControllerAdvice")
            .or()
            .areAnnotatedWith("org.springframework.web.bind.annotation.RestControllerAdvice")
            .should()
            .resideInAPackage("..ui..")
            .because("controller advice translates errors/responses for the web layer")

    // ---------------------------------------------------------------- transactions

    // Transaction boundaries are use-case boundaries, so @Transactional (Spring's and jakarta's) lives in `application`.
    // Domain repositories are Spring Data interfaces (transactions come from SimpleJpaRepository) and the Redis repository
    // does not use transactions; clients adapters and ui/config must not open transactions either. No exceptions.
    @ArchTest
    val transactionalClassesLiveInApplication: ArchRule =
        classes()
            .that()
            .areAnnotatedWith(SPRING_TRANSACTIONAL)
            .or()
            .areAnnotatedWith(JAKARTA_TRANSACTIONAL)
            .should()
            .resideInAPackage("..application..")
            .because("transaction boundaries belong to application services")
            // no class-level @Transactional exists today (only method-level); keep the guard anyway
            .allowEmptyShould(true)

    @ArchTest
    val transactionalMethodsLiveInApplication: ArchRule =
        methods()
            .that()
            .areAnnotatedWith(SPRING_TRANSACTIONAL)
            .or()
            .areAnnotatedWith(JAKARTA_TRANSACTIONAL)
            .should()
            .beDeclaredInClassesThat()
            .resideInAPackage("..application..")
            .because("transaction boundaries belong to application services")

    // ---------------------------------------------------------------- 2. exceptions

    // The only exception type defined in this code base is BaseException(ErrorCode). New exception types must extend
    // it (and add an ErrorCode) instead of introducing a parallel hierarchy.
    @ArchTest
    val exceptionTypesMustExtendBaseException: ArchRule =
        classes()
            .that()
            .areAssignableTo(Throwable::class.java)
            .and()
            .resideInAPackage("com.ark..")
            .should()
            .beAssignableTo(BASE_EXCEPTION)
            .because("custom exceptions must be the common ErrorCode-based BaseException (or a subclass)")

    // What is checkable: which exception *constructors* domain/application code calls (`throw X(...)`, `orElseThrow { X() }`,
    // Kotlin's `error()`/`check()`/`require()` which inline to `new IllegalStateException/IllegalArgumentException`).
    // Allowed: BaseException (+ subclasses) for business errors, and IllegalState/IllegalArgument for broken invariants
    // (programmer errors that surface as HTTP 500 via GlobalExceptionHandler's fallback, not business errors).
    // Explicit exception: UserDetailsService must throw Spring Security's UsernameNotFoundException (framework contract).
    // Not covered: rethrowing a caught exception (`throw e` has no constructor call, e.g. in clients) and
    // `Optional.orElseThrow()` without supplier.
    @ArchTest
    val domainAndApplicationMustThrowOnlyErrorCodeExceptions: ArchRule =
        noClasses()
            .that()
            .resideInAnyPackage(*DOMAIN_PACKAGES, "..application..")
            .should()
            .callConstructorWhere(constructsDisallowedBusinessThrowable())
            .because("business errors must be BaseException(ErrorCode); IllegalState/IllegalArgument only for broken invariants")

    // Controllers, filters, handlers... must not create exceptions. Errors originate in application/domain (BaseException)
    // and are translated by GlobalExceptionHandler. Authorization guards live in application (`..application.auth`).
    // Explicit exception: AuthorizationAspect fails fast on a *developer* misconfiguration of @Authorize
    // (unknown/null parameter name, missing handler). That is not a request error and surfaces as a generic 500.
    @ArchTest
    val uiMustNotCreateExceptions: ArchRule =
        noClasses()
            .that()
            .resideInAPackage("..ui..")
            .and()
            .doNotHaveFullyQualifiedName(AUTHORIZATION_ASPECT)
            .should()
            .callConstructorWhere(constructsAnyThrowable())
            .because("ui must not throw; let application/guards raise BaseException and GlobalExceptionHandler translate it")

    // ---------------------------------------------------------------- 3. dependency injection

    // `lateinit var` is invisible to ArchUnit (kotlin.Metadata is not exposed), but every lateinit property access is
    // compiled with a null check that calls Intrinsics.throwUninitializedPropertyAccessException. Calling it from a bean
    // is therefore a reliable marker for lateinit usage, regardless of the property's visibility.
    // JPA entities are not Spring beans, so their lateinit relations (e.g. ProductSku.product) are out of scope.
    @ArchTest
    val springBeansMustNotUseLateinit: ArchRule =
        noClasses()
            .that(areSpringBeans())
            .should()
            .callMethod(
                "kotlin.jvm.internal.Intrinsics",
                "throwUninitializedPropertyAccessException",
                "java.lang.String",
            ).because("inject dependencies through the constructor, not through lateinit var properties")

    // Fields: @Autowired/@Inject/@Resource on any field is covered by ArchitectureRulesTest.noFieldInjection.
    // @Value on a field is only accepted when it is the Kotlin copy of a constructor-parameter @Value
    // (-Xannotation-default-target=param-property): the bean must have at least as many @Value constructor parameters
    // as @Value fields. Names are not available in bytecode, so this is a count-based check.
    @ArchTest
    val springBeansMustNotUseValueFieldInjection: ArchRule =
        fields()
            .that()
            .areDeclaredInClassesThat(areSpringBeans())
            .should(notBeValueInjectedOutsideConstructor())
            .because("@Value is allowed on constructor parameters only")

    @ArchTest
    val springBeansMustNotUseSetterInjection: ArchRule =
        noMethods()
            .that()
            .areDeclaredInClassesThat(areSpringBeans())
            .and(notKotlinAnnotationHolders())
            .should()
            .beAnnotatedWith(AUTOWIRED)
            .orShould()
            .beAnnotatedWith(VALUE)
            .orShould()
            .beAnnotatedWith("jakarta.inject.Inject")
            .orShould()
            .beAnnotatedWith("jakarta.annotation.Resource")
            .because("setter/method injection is forbidden; use the constructor")

    // ---------------------------------------------------------------- helpers

    private fun areSpringBeans(): DescribedPredicate<JavaClass> =
        object : DescribedPredicate<JavaClass>("are Spring beans (stereotype annotated)") {
            override fun test(input: JavaClass): Boolean = STEREOTYPES.any { input.isAnnotatedWith(it) }
        }

    /** Kotlin emits `getX$annotations()` synthetic methods to carry property-targeted annotations. */
    private fun notKotlinAnnotationHolders(): DescribedPredicate<com.tngtech.archunit.core.domain.JavaMethod> =
        object : DescribedPredicate<com.tngtech.archunit.core.domain.JavaMethod>("are not Kotlin \$annotations holders") {
            override fun test(input: com.tngtech.archunit.core.domain.JavaMethod): Boolean = !input.name.endsWith("\$annotations")
        }

    private fun constructsAnyThrowable(): DescribedPredicate<JavaConstructorCall> =
        object : DescribedPredicate<JavaConstructorCall>("construct a Throwable") {
            override fun test(input: JavaConstructorCall): Boolean =
                !isCompilerGenerated(input) && input.targetOwner.isAssignableTo(Throwable::class.java)
        }

    private fun constructsDisallowedBusinessThrowable(): DescribedPredicate<JavaConstructorCall> =
        object : DescribedPredicate<JavaConstructorCall>("construct a Throwable other than BaseException/IllegalState/IllegalArgument") {
            override fun test(input: JavaConstructorCall): Boolean {
                val target = input.targetOwner
                if (isCompilerGenerated(input) || !target.isAssignableTo(Throwable::class.java)) return false
                if (target.isAssignableTo(BASE_EXCEPTION)) return false
                if (target.name in INVARIANT_EXCEPTIONS) return false
                val springSecurityContract =
                    input.originOwner.name == USER_DETAILS_SERVICE && target.name == USERNAME_NOT_FOUND
                return !springSecurityContract
            }
        }

    // Kotlin synthesizes exception constructions that are not written by developers: NoWhenBranchMatchedException for
    // exhaustive `when`, and UnsupportedOperationException inside synthetic `$default` bridge methods.
    private fun isCompilerGenerated(call: JavaConstructorCall): Boolean =
        call.targetOwner.name == NO_WHEN_BRANCH_MATCHED || call.origin.modifiers.contains(JavaModifier.SYNTHETIC)

    private fun notBeValueInjectedOutsideConstructor(): ArchCondition<JavaField> =
        object : ArchCondition<JavaField>("not be @Value-injected unless mirrored by a @Value constructor parameter") {
            override fun check(
                field: JavaField,
                events: ConditionEvents,
            ) {
                if (!field.isAnnotatedWith(VALUE)) return
                val owner = field.owner
                val valueFields = owner.fields.count { it.isAnnotatedWith(VALUE) }
                val valueConstructorParams =
                    owner.constructors.maxOfOrNull { constructor ->
                        constructor.parameters.count { it.isAnnotatedWith(VALUE) }
                    } ?: 0
                if (valueFields > valueConstructorParams) {
                    events.add(
                        SimpleConditionEvent.violated(
                            field,
                            "${field.description} is @Value-injected but ${owner.name} has only " +
                                "$valueConstructorParams @Value constructor parameter(s) for $valueFields @Value field(s)",
                        ),
                    )
                }
            }
        }

    private companion object {
        const val CONFIGURATION = "org.springframework.context.annotation.Configuration"
        const val SPRING_TRANSACTIONAL = "org.springframework.transaction.annotation.Transactional"
        const val JAKARTA_TRANSACTIONAL = "jakarta.transaction.Transactional"
        const val BEAN = "org.springframework.context.annotation.Bean"
        const val AUTOWIRED = "org.springframework.beans.factory.annotation.Autowired"
        const val VALUE = "org.springframework.beans.factory.annotation.Value"
        const val BASE_EXCEPTION = "com.ark.base.common.BaseException"
        const val NO_WHEN_BRANCH_MATCHED = "kotlin.NoWhenBranchMatchedException"
        const val AUTHORIZATION_ASPECT = "com.ark.base.ui.auth.AuthorizationAspect"
        const val USER_DETAILS_SERVICE = "com.ark.base.application.UserDetailsService"
        const val USERNAME_NOT_FOUND = "org.springframework.security.core.userdetails.UsernameNotFoundException"
        val INVARIANT_EXCEPTIONS = setOf("java.lang.IllegalStateException", "java.lang.IllegalArgumentException")
        val STEREOTYPES =
            listOf(
                "org.springframework.stereotype.Component",
                "org.springframework.stereotype.Service",
                "org.springframework.stereotype.Controller",
                "org.springframework.stereotype.Repository",
                "org.springframework.web.bind.annotation.RestController",
                "org.springframework.web.bind.annotation.ControllerAdvice",
                "org.springframework.web.bind.annotation.RestControllerAdvice",
                CONFIGURATION,
            )
    }
}
