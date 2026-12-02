package com.ark.architecture

/** Domain (ports, entities, repositories) packages of the `domain` module. `com.ark.base.common` is a split package and left out. */
internal val DOMAIN_PACKAGES =
    arrayOf(
        "com.ark.base.auth..",
        "com.ark.base.file..",
        "com.ark.base.notification..",
        "com.ark.base.user..",
        "com.ark.blog.post..",
        "com.ark.commerce.order..",
        "com.ark.commerce.product..",
    )
