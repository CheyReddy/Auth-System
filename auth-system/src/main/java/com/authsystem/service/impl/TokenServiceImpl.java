package com.authsystem.service.impl;

import com.authsystem.dto.PasswordResetTokenEntity;
import com.authsystem.repo.PasswordResetTokenRepository;
import com.authsystem.service.TokenService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TokenServiceImpl implements TokenService {

    private final PasswordResetTokenRepository tokenRepository;

    @Override
    public void deleteUser(Long id) {
        PasswordResetTokenEntity existingUserToken = tokenRepository.findByUserId(id)
                .orElseThrow(() -> new RuntimeException("User token not found"));
        if (existingUserToken != null) {
            tokenRepository.delete(existingUserToken);
        }
    }
}
