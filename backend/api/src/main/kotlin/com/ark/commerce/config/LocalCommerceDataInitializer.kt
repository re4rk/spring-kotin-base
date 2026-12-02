package com.ark.commerce.config

import com.ark.commerce.application.LocalProductSeedService
import org.springframework.boot.ApplicationArguments
import org.springframework.boot.ApplicationRunner
import org.springframework.context.annotation.Profile
import org.springframework.core.annotation.Order
import org.springframework.stereotype.Component

@Profile("local")
@Component
@Order(2)
class LocalCommerceDataInitializer(
    private val localProductSeedService: LocalProductSeedService,
) : ApplicationRunner {
    override fun run(args: ApplicationArguments) {
        localProductSeedService.seedIfEmpty()
    }
}
