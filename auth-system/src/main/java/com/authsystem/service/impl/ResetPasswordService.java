package com.authsystem.service.impl;

import com.authsystem.dto.PasswordResetTokenEntity;
import com.authsystem.dto.UserEntity;
import com.authsystem.repo.PasswordResetTokenRepository;
import com.authsystem.repo.UserRepository;
import com.authsystem.util.TokenUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ResetPasswordService {

    private final PasswordResetTokenRepository tokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;

    public void resetPassword(String rawToken, String newPassword){
        String tokenHash = TokenUtil.sha256(rawToken);

        PasswordResetTokenEntity resetToken =
                tokenRepository.findByTokenHash(tokenHash)
                        .orElseThrow(() -> new RuntimeException("Invalid token"));

        if (resetToken.isUsed()) {
            throw new RuntimeException("Token already used");
        }

        if (resetToken.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Token expired");
        }

        UserEntity user = resetToken.getUser();

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        resetToken.setUsed(true);
        tokenRepository.save(resetToken);
    }

}
