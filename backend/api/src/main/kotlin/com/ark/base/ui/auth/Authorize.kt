package com.ark.base.ui.auth

import com.ark.base.application.auth.AccessType

@Target(AnnotationTarget.FUNCTION)
@Retention(AnnotationRetention.RUNTIME)
annotation class Authorize(
    val value: AccessType,
    val param: String,
)
