package com.ark.base.application

import com.ark.base.notification.email.EmailLog
import com.ark.base.notification.email.EmailStatus
import com.ark.base.notification.kakao.KakaoLog
import com.ark.base.notification.kakao.KakaoStatus
import com.ark.base.notification.push.PushLog
import com.ark.base.notification.push.PushStatus
import com.ark.base.notification.slack.SlackLog
import com.ark.base.notification.slack.SlackStatus
import com.ark.base.notification.sms.SmsLog
import com.ark.base.notification.sms.SmsStatus
import com.ark.base.notification.sse.SseLog
import com.ark.base.notification.sse.SseStatus
import java.time.LocalDateTime

data class EmailLogResponse(
    val id: Long,
    val receiverEmail: String,
    val senderEmail: String,
    val subject: String,
    val status: EmailStatus,
    val errorMessage: String?,
    val sentAt: LocalDateTime?,
    val createdAt: LocalDateTime,
) {
    companion object {
        fun from(log: EmailLog) =
            EmailLogResponse(
                id = log.id,
                receiverEmail = log.receiverEmail,
                senderEmail = log.senderEmail,
                subject = log.subject,
                status = log.status,
                errorMessage = log.errorMessage,
                sentAt = log.sentAt,
                createdAt = log.createdAt,
            )
    }
}

data class SmsLogResponse(
    val id: Long,
    val recipient: String,
    val message: String,
    val status: SmsStatus,
    val errorMessage: String?,
    val sentAt: LocalDateTime?,
    val createdAt: LocalDateTime,
) {
    companion object {
        fun from(log: SmsLog) =
            SmsLogResponse(
                id = log.id,
                recipient = log.recipient,
                message = log.message,
                status = log.status,
                errorMessage = log.errorMessage,
                sentAt = log.sentAt,
                createdAt = log.createdAt,
            )
    }
}

data class SlackLogResponse(
    val id: Long,
    val channel: String,
    val message: String,
    val status: SlackStatus,
    val errorMessage: String?,
    val sentAt: LocalDateTime?,
    val createdAt: LocalDateTime,
) {
    companion object {
        fun from(log: SlackLog) =
            SlackLogResponse(
                id = log.id,
                channel = log.channel,
                message = log.message,
                status = log.status,
                errorMessage = log.errorMessage,
                sentAt = log.sentAt,
                createdAt = log.createdAt,
            )
    }
}

data class KakaoLogResponse(
    val id: Long,
    val recipient: String,
    val message: String,
    val status: KakaoStatus,
    val errorMessage: String?,
    val sentAt: LocalDateTime?,
    val createdAt: LocalDateTime,
) {
    companion object {
        fun from(log: KakaoLog) =
            KakaoLogResponse(
                id = log.id,
                recipient = log.recipient,
                message = log.message,
                status = log.status,
                errorMessage = log.errorMessage,
                sentAt = log.sentAt,
                createdAt = log.createdAt,
            )
    }
}

data class PushLogResponse(
    val id: Long,
    val recipient: String,
    val title: String,
    val body: String,
    val status: PushStatus,
    val errorMessage: String?,
    val sentAt: LocalDateTime?,
    val createdAt: LocalDateTime,
) {
    companion object {
        fun from(log: PushLog) =
            PushLogResponse(
                id = log.id,
                recipient = log.recipient,
                title = log.title,
                body = log.body,
                status = log.status,
                errorMessage = log.errorMessage,
                sentAt = log.sentAt,
                createdAt = log.createdAt,
            )
    }
}

data class SseLogResponse(
    val id: Long,
    val userId: Long,
    val eventType: String,
    val data: String,
    val status: SseStatus,
    val errorMessage: String?,
    val sentAt: LocalDateTime?,
    val createdAt: LocalDateTime,
) {
    companion object {
        fun from(log: SseLog) =
            SseLogResponse(
                id = log.id,
                userId = log.userId,
                eventType = log.eventType,
                data = log.data,
                status = log.status,
                errorMessage = log.errorMessage,
                sentAt = log.sentAt,
                createdAt = log.createdAt,
            )
    }
}
