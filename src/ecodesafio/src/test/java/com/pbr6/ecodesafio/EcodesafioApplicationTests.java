package com.pbr6.ecodesafio;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;

@Import(TestcontainersConfiguration.class)
@SpringBootTest
class EcodesafioApplicationTests {

    @Test
    void contextLoads() {
    }

}
