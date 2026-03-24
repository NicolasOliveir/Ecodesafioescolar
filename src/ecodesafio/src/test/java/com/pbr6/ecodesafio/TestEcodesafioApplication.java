package com.pbr6.ecodesafio;

import org.springframework.boot.SpringApplication;

public class TestEcodesafioApplication {

    public static void main(String[] args) {
        SpringApplication.from(EcodesafioApplication::main).with(TestcontainersConfiguration.class).run(args);
    }

}
