package com.ark.architecture

import com.tngtech.archunit.core.importer.ImportOption
import com.tngtech.archunit.core.importer.Location

/** Skip classes that live in this test module so only production modules are analyzed. */
object ProductionModulesOnly : ImportOption {
    override fun includes(location: Location): Boolean = !location.contains("architecture-test")
}
