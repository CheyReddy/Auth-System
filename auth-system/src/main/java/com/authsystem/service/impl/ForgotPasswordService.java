package com.authsystem.service.impl;

import com.authsystem.dto.PasswordResetTokenEntity;
import com.authsystem.repo.PasswordResetTokenRepository;
import com.authsystem.repo.UserRepository;
import com.authsystem.util.TokenUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ForgotPasswordService {

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    public void forgotPassword(String email){

        userRepository.findByEmail(email).ifPresent(user -> {

            String rawToken = UUID.randomUUID().toString();
            String tokenHash = TokenUtil.sha256(rawToken);

            PasswordResetTokenEntity resetToken = new PasswordResetTokenEntity();
            resetToken.setUser(user);
            resetToken.setEmail(email);
            resetToken.setTokenHash(tokenHash);
            resetToken.setExpiresAt(LocalDateTime.now().plusMinutes(15));
            resetToken.setUsed(false);

            tokenRepository.save(resetToken);

            String link =
                    "http://localhost:5173/reset-password?token=" + rawToken;

            emailService.sendResetEmail(email, link);
        });
    }

}
