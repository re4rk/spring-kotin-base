package com.ark.base.ui.admin

import com.ark.base.application.NotificationChannel
import com.ark.base.application.NotificationLogService
import org.springframework.data.domain.PageRequest
import org.springframework.data.domain.Sort
import org.springframework.stereotype.Controller
import org.springframework.ui.Model
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestParam

@Controller
@RequestMapping("/admin/logs")
class AdminLogController(
    private val notificationLogService: NotificationLogService,
) {
    @GetMapping("/email")
    fun emailLogs(
        model: Model,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "20") size: Int,
    ): String = renderLogs(NotificationChannel.EMAIL, model, page, size, "base/admin/logs/email")

    @GetMapping("/sms")
    fun smsLogs(
        model: Model,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "20") size: Int,
    ): String = renderLogs(NotificationChannel.SMS, model, page, size, "base/admin/logs/sms")

    @GetMapping("/slack")
    fun slackLogs(
        model: Model,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "20") size: Int,
    ): String = renderLogs(NotificationChannel.SLACK, model, page, size, "base/admin/logs/slack")

    @GetMapping("/kakao")
    fun kakaoLogs(
        model: Model,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "20") size: Int,
    ): String = renderLogs(NotificationChannel.KAKAO, model, page, size, "base/admin/logs/kakao")

    @GetMapping("/push")
    fun pushLogs(
        model: Model,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "20") size: Int,
    ): String = renderLogs(NotificationChannel.PUSH, model, page, size, "base/admin/logs/push")

    @GetMapping("/sse")
    fun sseLogs(
        model: Model,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "20") size: Int,
    ): String = renderLogs(NotificationChannel.SSE, model, page, size, "base/admin/logs/sse")

    private fun renderLogs(
        channel: NotificationChannel,
        model: Model,
        page: Int,
        size: Int,
        view: String,
    ): String {
        val result = notificationLogService.getLogs(channel, pageable(page, size))
        model.addAttribute("logs", result.logs)
        model.addAttribute("stats", result.stats)
        return view
    }

    private fun pageable(
        page: Int,
        size: Int,
    ) = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "id"))
}
