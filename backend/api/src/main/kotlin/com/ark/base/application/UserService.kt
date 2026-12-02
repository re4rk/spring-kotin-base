package com.ark.base.application

import com.ark.base.common.BaseException
import com.ark.base.common.ErrorCode
import com.ark.base.common.PasswordTransportResolver
import com.ark.base.user.PasswordEncoder
import com.ark.base.user.User
import com.ark.base.user.UserRepository
import com.ark.base.user.findByIdOrThrow
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class UserService(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val passwordTransportResolver: PasswordTransportResolver,
) {
    @Transactional(readOnly = true)
    fun findByEmail(email: String): User? = userRepository.findByEmail(email)

    @Transactional(readOnly = true)
    fun findById(userId: Long): User? = userRepository.findById(userId).orElse(null)

    @Transactional(readOnly = true)
    fun getById(userId: Long): User = userRepository.findByIdOrThrow(userId)

    @Transactional(readOnly = true)
    fun listUsers(pageable: Pageable): Page<UserResponse> = userRepository.findAll(pageable).map { UserResponse.from(it) }

    @Transactional(readOnly = true)
    fun listAdminUsers(pageable: Pageable): Page<AdminUserView> = userRepository.findAll(pageable).map { AdminUserView.from(it) }

    @Transactional(readOnly = true)
    fun findAdminUserByEmail(email: String): AdminUserView? = userRepository.findByEmail(email)?.let { AdminUserView.from(it) }

    @Transactional(readOnly = true)
    fun getAdminUserByEmail(email: String): AdminUserView = findAdminUserByEmail(email) ?: throw BaseException(ErrorCode.USER_NOT_FOUND)

    @Transactional(readOnly = true)
    fun findUserResponseByEmail(email: String): UserResponse? = userRepository.findByEmail(email)?.let { UserResponse.from(it) }

    @Transactional(readOnly = true)
    fun getUserResponse(userId: Long): UserResponse = UserResponse.from(userRepository.findByIdOrThrow(userId))

    @Transactional
    fun changePassword(
        userId: Long,
        request: ChangePasswordRequest,
    ) {
        val user = userRepository.findByIdOrThrow(userId)

        if (!user.matchesPassword(passwordTransportResolver.resolve(request.currentPassword), passwordEncoder)) {
            throw BaseException(ErrorCode.USER_LOGIN_FAILED)
        }
        user.changePassword(passwordTransportResolver.resolve(request.newPassword), passwordEncoder)
    }

    @Transactional
    fun delete(
        userId: Long,
        deletedBy: String,
    ) {
        val user = userRepository.findByIdOrThrow(userId)
        user.delete(deletedBy)
    }
}
