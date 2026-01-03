package com.authsystem.controller;

import com.authsystem.io.ForgotPasswordRequest;
import com.authsystem.io.ResetPasswordRequest;
import com.authsystem.service.impl.ForgotPasswordService;
import com.authsystem.service.impl.ResetPasswordService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Auth APIs", description = "Authentication & Password Recovery")
public class ForgotPasswordController {

    private final ForgotPasswordService forgotPasswordService;
    private final ResetPasswordService resetPasswordService;

    @Operation(
            summary = "Send reset password link",
            description = "Sends password reset link to registered email"
    )
    @PostMapping("/forgot-password")
    public void forgotPassword(@RequestBody ForgotPasswordRequest req) {
        forgotPasswordService.forgotPassword(req.getEmail());
    }

    @Operation(
            summary = "Reset password",
            description = "Resets password using valid token"
    )
    @PostMapping("/reset-password")
    public void resetPassword(@RequestBody ResetPasswordRequest req) {
        resetPasswordService.resetPassword(req.getToken(), req.getNewPassword());
    }

}
