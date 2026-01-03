package com.authsystem.controller;

import com.authsystem.io.UserRequest;
import com.authsystem.io.UserResponse;
import com.authsystem.service.TokenService;
import com.authsystem.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RequestMapping("/api")
@RequiredArgsConstructor
@RestController
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse createUser(@RequestBody UserRequest req){
        try{
            return userService.createUser(req);
        }
        catch(Exception e){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unable to create User"+e.getMessage());
        }
    }

    @GetMapping("/admin/users")
    public List<UserResponse> fetchUsers(){
        return userService.readUsers();
    }

    @ResponseStatus(HttpStatus.NO_CONTENT)
    @DeleteMapping("/admin/users/{userId}")
    public void deleteUser(@PathVariable String userId){
        try{
            userService.deleteUser(userId);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }
    }

}
