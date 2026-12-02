package com.ark.base.application.auth

import com.ark.base.application.UserService
import com.ark.base.common.BaseException
import com.ark.base.common.CurrentUserProvider
import com.ark.base.common.ErrorCode
import org.springframework.stereotype.Component

@Component
class AccessGuard(
    private val currentUserProvider: CurrentUserProvider,
    private val userService: UserService,
) {
    fun currentUserId(): Long = currentUserProvider.getUserId()

    fun requireSelf(targetUserId: Long) {
        if (currentUserId() != targetUserId) throw BaseException(ErrorCode.ACCESS_DENIED)
    }

    fun requireCurrentUser(targetUserId: Long?) {
        if (targetUserId == null || targetUserId != currentUserId()) throw BaseException(ErrorCode.ACCESS_DENIED)
    }

    fun requireSelfByEmail(email: String) {
        val user = userService.findByEmail(email) ?: return
        requireSelf(user.id)
    }
}
