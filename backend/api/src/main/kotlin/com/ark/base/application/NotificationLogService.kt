package com.ark.base.application

import com.ark.base.notification.email.EmailLogRepository
import com.ark.base.notification.email.EmailStatus
import com.ark.base.notification.kakao.KakaoLogRepository
import com.ark.base.notification.kakao.KakaoStatus
import com.ark.base.notification.push.PushLogRepository
import com.ark.base.notification.push.PushStatus
import com.ark.base.notification.slack.SlackLogRepository
import com.ark.base.notification.slack.SlackStatus
import com.ark.base.notification.sms.SmsLogRepository
import com.ark.base.notification.sms.SmsStatus
import com.ark.base.notification.sse.SseLogRepository
import com.ark.base.notification.sse.SseStatus
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

enum class NotificationChannel { EMAIL, SMS, SLACK, KAKAO, PUSH, SSE }

data class NotificationLogPage(
    val logs: Page<*>,
    val stats: LogStats,
)

@Service
class NotificationLogService(
    private val emailLogRepository: EmailLogRepository,
    private val smsLogRepository: SmsLogRepository,
    private val slackLogRepository: SlackLogRepository,
    private val kakaoLogRepository: KakaoLogRepository,
    private val pushLogRepository: PushLogRepository,
    private val sseLogRepository: SseLogRepository,
) {
    @Transactional(readOnly = true)
    fun getLogs(
        channel: NotificationChannel,
        pageable: Pageable,
    ): NotificationLogPage =
        when (channel) {
            NotificationChannel.EMAIL ->
                NotificationLogPage(
                    emailLogRepository.findAll(pageable).map { EmailLogResponse.from(it) },
                    buildLogStats(EmailStatus.entries.toTypedArray(), emailLogRepository.countGroupedByStatus()),
                )
            NotificationChannel.SMS ->
                NotificationLogPage(
                    smsLogRepository.findAll(pageable).map { SmsLogResponse.from(it) },
                    buildLogStats(SmsStatus.entries.toTypedArray(), smsLogRepository.countGroupedByStatus()),
                )
            NotificationChannel.SLACK ->
                NotificationLogPage(
                    slackLogRepository.findAll(pageable).map { SlackLogResponse.from(it) },
                    buildLogStats(SlackStatus.entries.toTypedArray(), slackLogRepository.countGroupedByStatus()),
                )
            NotificationChannel.KAKAO ->
                NotificationLogPage(
                    kakaoLogRepository.findAll(pageable).map { KakaoLogResponse.from(it) },
                    buildLogStats(KakaoStatus.entries.toTypedArray(), kakaoLogRepository.countGroupedByStatus()),
                )
            NotificationChannel.PUSH ->
                NotificationLogPage(
                    pushLogRepository.findAll(pageable).map { PushLogResponse.from(it) },
                    buildLogStats(PushStatus.entries.toTypedArray(), pushLogRepository.countGroupedByStatus()),
                )
            NotificationChannel.SSE ->
                NotificationLogPage(
                    sseLogRepository.findAll(pageable).map { SseLogResponse.from(it) },
                    buildLogStats(SseStatus.entries.toTypedArray(), sseLogRepository.countGroupedByStatus()),
                )
        }
}
