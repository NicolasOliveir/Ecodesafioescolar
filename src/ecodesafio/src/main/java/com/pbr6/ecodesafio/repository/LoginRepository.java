package com.pbr6.ecodesafio.repository;


import com.pbr6.ecodesafio.model.Login;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoginRepository extends JpaRepository<Login, Long> {
    Login findByEmail(String username);
}
