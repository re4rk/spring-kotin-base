package com.ark.base.application

import com.ark.base.auth.oauth.OAuthProvider
import com.ark.base.auth.oauth.UserOAuthAccount
import com.ark.base.user.User
import com.ark.base.user.UserRole

data class OAuthCallbackRequest(
    val code: String,
    val state: String,
    val redirectUri: String,
)

data class OAuthAuthorizationResponse(
    val state: String,
    val authorizationUrl: String,
)

data class AuthenticatedUser(
    val id: Long,
    val email: String,
    val role: UserRole,
) {
    companion object {
        fun from(user: User) = AuthenticatedUser(id = user.id, email = user.email, role = user.role)
    }
}

data class LinkedOAuthAccountResponse(
    val provider: OAuthProvider,
    val providerEmail: String?,
) {
    companion object {
        fun from(account: UserOAuthAccount) =
            LinkedOAuthAccountResponse(
                provider = account.provider,
                providerEmail = account.providerEmail,
            )
    }
}
