package com.example.car.controller;

import com.example.car.config.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
        import com.example.car.model.User;
import com.example.car.repository.UserRepository;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/user")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class UserController {

    @Autowired
    private UserRepository repo;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return repo.save(user);
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User user) {

        Map<String, Object> response = new HashMap<>();

        User existingUser = repo.findByEmail(user.getEmail());

        if (existingUser == null) {
            response.put("success", false);
            response.put("message", "User not found");
            return response;
        }

        if (!existingUser.getPassword().equals(user.getPassword())) {
            response.put("success", false);
            response.put("message", "Invalid password");
            return response;
        }

        String token = JwtUtil.generateToken(existingUser.getEmail());

        Map<String, Object> userMap = new HashMap<>();
        userMap.put("id", existingUser.getId());
        userMap.put("email", existingUser.getEmail());
        userMap.put("fullname", existingUser.getFullName());
        userMap.put("role", existingUser.getRole());

        response.put("success", true);
        response.put("token", token);
        response.put("user", userMap);

        return response;
    }
}