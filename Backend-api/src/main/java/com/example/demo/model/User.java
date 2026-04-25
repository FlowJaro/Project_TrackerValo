package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users") // ⚠️ usa "users", no "user"
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idUser;

    private String username;
    private String password;
    private String email;
    private boolean active;

    // Getters y Setters
    public Long getIdUser() { return idUser; }

    public void setIdUser(Long idUser) { this.idUser = idUser; }

    public String getUsername() { return username; }

    public void setUsername(String username) { this.username = username; }

    public String getPassword() { return password; }

    public void setPassword(String password) { this.password = password; }

    public String getEmail() { return email; }

    public void setEmail(String email) { this.email = email; }

    public boolean isActive() { return active; }

    public void setActive(boolean active) { this.active = active; }
}