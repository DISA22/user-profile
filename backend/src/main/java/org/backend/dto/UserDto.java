package org.backend.dto;

public record UserDto(
        Long id,
        String name,
        String email,
        int age,
        String city,
        String profession
){
}
