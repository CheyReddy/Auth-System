package com.authsystem.io;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(description = "Reset password request")
public class ResetPasswordRequest {

    @Schema(
            description = "Password reset token",
            example = "c9a1f1c1-6f6e-4c8c-a9aa-9db3b4b0aabc"
    )
    private String token;

    @Schema(
            description = "New password",
            example = "Test@123"
    )
    private String newPassword;
}
