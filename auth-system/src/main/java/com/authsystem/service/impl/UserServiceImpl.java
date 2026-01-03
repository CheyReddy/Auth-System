package com.authsystem.service.impl;

import com.authsystem.dto.UserEntity;
import com.authsystem.io.UserRequest;
import com.authsystem.io.UserResponse;
import com.authsystem.repo.UserRepository;
import com.authsystem.service.TokenService;
import com.authsystem.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;

    @Override
    public UserResponse createUser(UserRequest request) {
        UserEntity newUser = convertToEntity(request);
        newUser = userRepository.save(newUser);
        return convertToResponse(newUser);
    }

    public String convertUsernameToTitleCase(String name){
        return (name.substring(0,1).toUpperCase() + name.substring(1).toLowerCase()).trim();
    }

    private UserResponse convertToResponse(UserEntity newUser) {
        return UserResponse.builder()
                .username(newUser.getUsername())
                .role(newUser.getRole())
                .email(newUser.getEmail())
                .createdAt(newUser.getCreatedAt())
                .updatedAt(newUser.getUpdatedAt())
                .userId(newUser.getUserId())
                .build();
    }

    private UserEntity convertToEntity(UserRequest request) {
        return UserEntity.builder()
                .userId(UUID.randomUUID().toString())
                .username(convertUsernameToTitleCase(request.getUsername()))
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .build();
    }

    @Override
    public void deleteUser(String userId) {
        UserEntity existingUser = userRepository.findByUserId(userId)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        tokenService.deleteUser(existingUser.getId());
        userRepository.delete(existingUser);
    }

    @Override
    public String getUserRole(String email) {
        UserEntity existingUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found for the email: "+email));
        return existingUser.getRole();
    }

    @Override
    public List<UserResponse> readUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
}
