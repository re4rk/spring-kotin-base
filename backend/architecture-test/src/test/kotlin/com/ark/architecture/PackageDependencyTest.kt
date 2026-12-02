package com.ark.architecture

import com.tngtech.archunit.base.DescribedPredicate
import com.tngtech.archunit.core.domain.JavaClass
import com.tngtech.archunit.core.domain.JavaClasses
import com.tngtech.archunit.core.importer.ImportOption
import com.tngtech.archunit.junit.AnalyzeClasses
import com.tngtech.archunit.junit.ArchTest
import com.tngtech.archunit.lang.ArchRule
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.classes
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses

@AnalyzeClasses(packages = ["com.ark"], importOptions = [ImportOption.DoNotIncludeTests::class, ProductionModulesOnly::class])
class PackageDependencyTest {
    @ArchTest
    val baseMustNotDependOnOtherArkPackages: ArchRule =
        noClasses()
            .that()
            .resideInAPackage("com.ark.base..")
            .should()
            .dependOnClassesThat(otherArkPackagesThan("base"))
            .because("com.ark.base must not depend on other com.ark.* packages")

    @ArchTest
    fun featurePackagesMayOnlyDependOnBaseAmongArkPackages(classes: JavaClasses) {
        featurePackageNames(classes).forEach { feature ->
            noClasses()
                .that()
                .resideInAPackage("com.ark.$feature..")
                .should()
                .dependOnClassesThat(otherArkPackagesThan("base", feature))
                .because("com.ark.$feature may only depend on com.ark.base among com.ark.* packages")
                .check(classes)
        }
    }

    // ---------------------------------------------------------------- feature isolation (blog / commerce)

    // Already implied by featurePackagesMayOnlyDependOnBaseAmongArkPackages; spelled out so the intent stays explicit
    // and a failure names the exact pair.
    @ArchTest
    val blogMustNotDependOnCommerce: ArchRule =
        noClasses()
            .that()
            .resideInAPackage("com.ark.blog..")
            .should()
            .dependOnClassesThat()
            .resideInAPackage("com.ark.commerce..")
            .because("features are independent; share through com.ark.base only")

    @ArchTest
    val commerceMustNotDependOnBlog: ArchRule =
        noClasses()
            .that()
            .resideInAPackage("com.ark.commerce..")
            .should()
            .dependOnClassesThat()
            .resideInAPackage("com.ark.blog..")
            .because("features are independent; share through com.ark.base only")

    // Public surface of `base` for features: shared types (common), application services/DTOs and the guards
    // (`application.auth`), the auth annotations in `ui.auth`, and the notification ports (EmailClient, KakaoClient, ...),
    // which are domain ports used by event handlers. Everything else in base (user, auth tokens/oauth, file, config, other ui)
    // is internal.
    @ArchTest
    val featuresMayOnlyUseBasePublicSurface: ArchRule =
        classes()
            .that()
            .resideInAnyPackage(*FEATURE_PACKAGES)
            .should()
            .onlyDependOnClassesThat(
                JavaClass.Predicates
                    .resideOutsideOfPackage("com.ark.base..")
                    .or(JavaClass.Predicates.resideInAnyPackage(*BASE_PUBLIC_PACKAGES)),
            ).because(
                "blog/commerce may use base only through common types, application services/DTOs/guards, " +
                    "ui.auth annotations and notification ports",
            )

    // Type-level guard inside the allowed packages: notification ports are fine, but their log repositories/entities
    // (and any other base Repository / @Entity) are not. Features reference users by id (Post.authorId, Order.userId).
    @ArchTest
    val featuresMustNotUseBaseRepositories: ArchRule =
        noClasses()
            .that()
            .resideInAnyPackage(*FEATURE_PACKAGES)
            .should()
            .dependOnClassesThat(
                JavaClass.Predicates
                    .resideInAPackage("com.ark.base..")
                    .and(JavaClass.Predicates.simpleNameEndingWith("Repository")),
            ).because("features must go through base application services instead of base repositories")

    @ArchTest
    val featuresMustNotUseBaseEntities: ArchRule =
        noClasses()
            .that()
            .resideInAnyPackage(*FEATURE_PACKAGES)
            .should()
            .dependOnClassesThat(
                JavaClass.Predicates
                    .resideInAPackage("com.ark.base..")
                    .and(jpaEntity()),
            ).because("features reference base data by id/DTO, not by JPA entity")

    // @Entity only: the shared `@MappedSuperclass` bases (BaseEntity/BaseAggregateEntity in base.common) are allowed on purpose.
    private fun jpaEntity(): DescribedPredicate<JavaClass> =
        object : DescribedPredicate<JavaClass>("are annotated with @Entity") {
            override fun test(input: JavaClass): Boolean = input.isAnnotatedWith("jakarta.persistence.Entity")
        }

    private fun featurePackageNames(classes: JavaClasses): Set<String> =
        classes
            .asSequence()
            .map { it.packageName }
            .filter { it.startsWith("com.ark.") }
            .map { it.removePrefix("com.ark.").substringBefore('.') }
            .filter { it.isNotEmpty() && it != "base" }
            .toSet()

    private companion object {
        val FEATURE_PACKAGES = arrayOf("com.ark.blog..", "com.ark.commerce..")
        val BASE_PUBLIC_PACKAGES =
            arrayOf(
                "com.ark.base.common..",
                "com.ark.base.application..",
                "com.ark.base.ui.auth..",
                "com.ark.base.notification..",
            )
    }

    private fun otherArkPackagesThan(vararg allowed: String): DescribedPredicate<JavaClass> {
        val allowedSet = allowed.toSet()
        return object : DescribedPredicate<JavaClass>("reside in other com.ark.* packages than $allowedSet") {
            override fun test(input: JavaClass): Boolean {
                val pkg = input.packageName
                if (!pkg.startsWith("com.ark.")) return false
                val segment = pkg.removePrefix("com.ark.").substringBefore('.')
                // com.ark.ArkApplication etc. (exactly com.ark) is allowed as composition root
                if (segment.isEmpty()) return false
                return segment !in allowedSet
            }
        }
    }
}
