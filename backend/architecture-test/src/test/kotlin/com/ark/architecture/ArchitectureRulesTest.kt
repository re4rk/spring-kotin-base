package com.ark.architecture

import com.tngtech.archunit.base.DescribedPredicate
import com.tngtech.archunit.core.domain.JavaClass
import com.tngtech.archunit.core.importer.ImportOption
import com.tngtech.archunit.junit.AnalyzeClasses
import com.tngtech.archunit.junit.ArchTest
import com.tngtech.archunit.lang.ArchRule
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.classes
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noFields
import com.tngtech.archunit.library.Architectures.layeredArchitecture
import com.tngtech.archunit.library.GeneralCodingRules
import com.tngtech.archunit.library.dependencies.Slice
import com.tngtech.archunit.library.dependencies.SlicesRuleDefinition.slices

/**
 * Architecture rules for the whole backend (api + domain + clients are all on this module's test classpath).
 *
 * Intended structure (inferred from the code base):
 * - `com.ark.<feature>.ui`          : web entry layer (controllers, filters, advice)
 * - `com.ark.<feature>.application` : use-case services, DTOs, event handlers
 * - `com.ark.<feature>.config`      : Spring configuration
 * - `com.ark.<feature>.<aggregate>` : domain (entities, repositories, domain ports such as *Client)
 * - `com.ark.clients..`             : infrastructure adapters implementing the domain ports
 *
 * Note: `com.ark.base.common` exists in both the domain and the api modules (split package), so it is
 * deliberately left out of the layer rules.
 *
 * Cross-feature rules (base <- blog/commerce) live in [PackageDependencyTest].
 */
@AnalyzeClasses(packages = ["com.ark"], importOptions = [ImportOption.DoNotIncludeTests::class, ProductionModulesOnly::class])
class ArchitectureRulesTest {
    // ---------------------------------------------------------------- layers

    @ArchTest
    val layerDependencyDirection: ArchRule =
        layeredArchitecture()
            .consideringOnlyDependenciesInLayers()
            .layer("Ui")
            .definedBy("..ui..")
            .layer("Application")
            .definedBy("..application..")
            .layer("ApiConfig")
            .definedBy("com.ark.base.config..", "com.ark.blog.config..", "com.ark.commerce.config..")
            .layer("Clients")
            .definedBy("com.ark.clients..")
            .whereLayer("Ui")
            .mayOnlyBeAccessedByLayers("ApiConfig")
            .whereLayer("Application")
            .mayOnlyBeAccessedByLayers("Ui", "ApiConfig")
            .whereLayer("ApiConfig")
            .mayNotBeAccessedByAnyLayer()
            .whereLayer("Clients")
            .mayNotBeAccessedByAnyLayer()
            .because("ui -> application -> domain; clients are adapters reached only through domain ports")

    // ---------------------------------------------------------------- domain independence

    private val domainPackages =
        arrayOf(
            "com.ark.base.auth..",
            "com.ark.base.file..",
            "com.ark.base.notification..",
            "com.ark.base.user..",
            "com.ark.blog.post..",
            "com.ark.commerce.order..",
            "com.ark.commerce.product..",
        )

    @ArchTest
    val uiMustNotDependOnRepositories: ArchRule =
        noClasses()
            .that()
            .resideInAPackage("..ui..")
            .should()
            .dependOnClassesThat(
                JavaClass.Predicates
                    .simpleNameEndingWith("Repository")
                    .and(JavaClass.Predicates.resideInAnyPackage(*domainPackages)),
            ).because("ui must go through application services instead of touching repositories directly")

    @ArchTest
    val domainMustNotDependOnUpperLayersOrAdapters: ArchRule =
        noClasses()
            .that()
            .resideInAnyPackage(*domainPackages)
            .should()
            .dependOnClassesThat()
            .resideInAnyPackage("..ui..", "..application..", "..config..", "com.ark.clients..")
            .because("the domain must not know the web layer, use-case layer or infrastructure adapters")

    @ArchTest
    val domainMustNotUseWebOrSecurityFrameworks: ArchRule =
        noClasses()
            .that()
            .resideInAnyPackage(*domainPackages)
            .should()
            .dependOnClassesThat()
            .resideInAnyPackage(
                "org.springframework.web..",
                "org.springframework.http..",
                "org.springframework.security..",
                "org.springframework.boot..",
                "org.springframework.mail..",
                "jakarta.servlet..",
                "io.minio..",
            ).because("the domain is persistence-aware (JPA/Redis) but must stay free of web/security/IO adapters")

    @ArchTest
    val domainMustNotBeSpringBeansOfWebOrServiceKind: ArchRule =
        noClasses()
            .that()
            .resideInAnyPackage(*domainPackages)
            .should()
            .beAnnotatedWith("org.springframework.stereotype.Service")
            .orShould()
            .beAnnotatedWith("org.springframework.stereotype.Controller")
            .orShould()
            .beAnnotatedWith("org.springframework.web.bind.annotation.RestController")
            .orShould()
            .beAnnotatedWith("org.springframework.context.annotation.Configuration")
            .because("use-case services, controllers and configuration belong to api, not the domain")

    @ArchTest
    val clientsMustNotDependOnApiLayers: ArchRule =
        noClasses()
            .that()
            .resideInAPackage("com.ark.clients..")
            .should()
            .dependOnClassesThat()
            .resideInAnyPackage("..ui..", "..application..", "com.ark.base.config..")
            .because("adapters must not depend on the api module")

    // ---------------------------------------------------------------- slices / cycles

    @ArchTest
    val noCyclesBetweenTopLevelPackages: ArchRule =
        slices()
            .matching("com.ark.(*)..")
            .should()
            .beFreeOfCycles()

    // `common` is a split package (domain: BaseEntity/ErrorCode/..., api: JwtProvider/SecurityUser/...), so the
    // slice would mix two modules and report a false cycle with `user`. It is excluded from this check.
    @ArchTest
    val noCyclesBetweenBasePackages: ArchRule =
        slices()
            .matching("com.ark.base.(*)..")
            .that(
                object : DescribedPredicate<Slice>("are not the split package 'common'") {
                    override fun test(input: Slice): Boolean = !input.description.endsWith("common")
                },
            ).should()
            .beFreeOfCycles()

    @ArchTest
    val noCyclesBetweenCommercePackages: ArchRule =
        slices()
            .matching("com.ark.commerce.(*)..")
            .should()
            .beFreeOfCycles()

    // ---------------------------------------------------------------- naming / placement

    @ArchTest
    val controllersLiveInUiAndAreNamedController: ArchRule =
        classes()
            .that()
            .areAnnotatedWith("org.springframework.web.bind.annotation.RestController")
            .or()
            .areAnnotatedWith("org.springframework.stereotype.Controller")
            .should()
            .resideInAPackage("..ui..")
            .andShould()
            .haveSimpleNameEndingWith("Controller")

    @ArchTest
    val servicesLiveInApplicationAndAreNamedService: ArchRule =
        classes()
            .that()
            .areAnnotatedWith("org.springframework.stereotype.Service")
            .should()
            .resideInAPackage("..application..")
            .andShould()
            .haveSimpleNameEndingWith("Service")

    @ArchTest
    val repositoriesLiveInDomain: ArchRule =
        classes()
            .that()
            .haveSimpleNameEndingWith("Repository")
            .and()
            .areNotAssignableTo("org.springframework.security.web.context.SecurityContextRepository")
            .should()
            .resideInAnyPackage(*domainPackages)
            .because("repositories are domain ports; api/clients must not define their own")

    @ArchTest
    val entitiesLiveInDomain: ArchRule =
        classes()
            .that()
            .areAnnotatedWith("jakarta.persistence.Entity")
            .or()
            .areAnnotatedWith("jakarta.persistence.MappedSuperclass")
            .should()
            .resideInAnyPackage(*domainPackages, "com.ark.base.common..")

    @ArchTest
    val controllersMustNotBeAccessedByOtherClasses: ArchRule =
        noClasses()
            .that()
            .resideOutsideOfPackage("..ui..")
            .should()
            .dependOnClassesThat()
            .haveSimpleNameEndingWith("Controller")

    @ArchTest
    val applicationMustNotDependOnControllers: ArchRule =
        noClasses()
            .that()
            .resideInAPackage("..application..")
            .should()
            .dependOnClassesThat()
            .areAnnotatedWith("org.springframework.web.bind.annotation.RestController")

    // ---------------------------------------------------------------- general coding rules

    // GeneralCodingRules.NO_CLASSES_SHOULD_USE_FIELD_INJECTION is not used: with Kotlin's
    // `-Xannotation-default-target=param-property`, `@Value` on a constructor property is also copied to the
    // backing field, which that rule reports as a false positive (JwtProvider). Only real field injection is banned.
    @ArchTest
    val noFieldInjection: ArchRule =
        noFields()
            .should()
            .beAnnotatedWith("org.springframework.beans.factory.annotation.Autowired")
            .orShould()
            .beAnnotatedWith("jakarta.inject.Inject")
            .orShould()
            .beAnnotatedWith("jakarta.annotation.Resource")
            .because("use constructor injection")

    @ArchTest
    val noJavaUtilLogging: ArchRule = GeneralCodingRules.NO_CLASSES_SHOULD_USE_JAVA_UTIL_LOGGING

    @ArchTest
    val noStandardStreams: ArchRule = GeneralCodingRules.NO_CLASSES_SHOULD_ACCESS_STANDARD_STREAMS

    @ArchTest
    val noGenericExceptions: ArchRule = GeneralCodingRules.NO_CLASSES_SHOULD_THROW_GENERIC_EXCEPTIONS
}
