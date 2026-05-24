package org.backend.controller;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.backend.dto.UserDto;
import org.springframework.web.bind.annotation.*;

@RestController
@Slf4j
@RequestMapping("/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
    private UserDto profile = new UserDto(1L, "Dinar", "email", 24, "Ufa", "bio");
    @GetMapping("/profile")
    public UserDto getProfile() {
        return profile;
    }

    @PutMapping("/profile")
    public UserDto updateProfile(@RequestBody UserDto userDto) {
        return userDto;
    }

    /*public UserDto updateterProfile(@RequestBody UserDto userDto) {
        return userDto;
    }*/
}
