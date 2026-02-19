package com.lexiai.legalassisant.dto;

import lombok.Data;

@Data
public class AuthRequest {
    private String email;
    private String password;
}
