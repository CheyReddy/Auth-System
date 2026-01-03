package com.authsystem.service;

import com.authsystem.io.UserRequest;
import com.authsystem.io.UserResponse;

import java.util.List;

public interface UserService {
    UserResponse createUser(UserRequest request);
    void deleteUser(String userId);
    String getUserRole(String email);
    List<UserResponse> readUsers();

}
