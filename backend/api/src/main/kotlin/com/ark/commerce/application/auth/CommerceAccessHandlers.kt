package com.ark.commerce.application.auth

import com.ark.base.application.auth.AccessGuard
import com.ark.base.application.auth.AccessType
import com.ark.base.application.auth.AccessTypeHandler
import com.ark.commerce.application.OrderService
import com.ark.commerce.application.ProductService
import org.springframework.stereotype.Component

@Component
class ProductOwnerAccessHandler(
    private val accessGuard: AccessGuard,
    private val productService: ProductService,
) : AccessTypeHandler {
    override val type = AccessType.PRODUCT_OWNER

    override fun authorize(param: Any) {
        accessGuard.requireCurrentUser(productService.getOwnerId(param as Long))
    }
}

@Component
class OrderBuyerAccessHandler(
    private val accessGuard: AccessGuard,
    private val orderService: OrderService,
) : AccessTypeHandler {
    override val type = AccessType.ORDER_BUYER

    override fun authorize(param: Any) {
        accessGuard.requireSelf(orderService.getBuyerId(param as Long))
    }
}

@Component
class OrderSellerAccessHandler(
    private val accessGuard: AccessGuard,
    private val orderService: OrderService,
) : AccessTypeHandler {
    override val type = AccessType.ORDER_SELLER

    override fun authorize(param: Any) {
        accessGuard.requireCurrentUser(orderService.getSellerId(param as Long))
    }
}
