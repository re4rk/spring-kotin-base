plugins {
    kotlin("jvm")
}

java {
    toolchain {
        languageVersion = JavaLanguageVersion.of(21)
    }
}

repositories {
    mavenCentral()
}

dependencies {
    // Transitive Spring/BOM versions are managed only in the producing modules, so
    // they would resolve without a version here. ArchUnit only needs the production
    // class files, not their third-party dependencies.
    testImplementation(project(":api")) { isTransitive = false }
    testImplementation(project(":domain")) { isTransitive = false }
    testImplementation(project(":clients")) { isTransitive = false }
    testImplementation("com.tngtech.archunit:archunit-junit5:1.4.1")
    testImplementation(kotlin("test"))
}

kotlin {
    compilerOptions {
        freeCompilerArgs.addAll("-Xjsr305=strict", "-Xannotation-default-target=param-property")
    }
}

tasks.withType<Test> {
    useJUnitPlatform()
}
