package com.pbr6.ecodesafio.service;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTCreationException;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.pbr6.ecodesafio.model.Login;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Service
public class TokenService {

    @Value(value = "${ecodesafio.security.secret}")
    private String secret;

    public String authenticate(Login login){
        try{
            var algoritmo = Algorithm.HMAC512(secret);
            return JWT.create()
                    .withIssuer("EcoDesafio")
                    .withClaim("id_Usuario", login.getId_login())
                    .withClaim("Role",login.getRole().toString())
                    .withExpiresAt(Instant.now().plus(2, ChronoUnit.HOURS))
                    .withSubject(login.getEmail())
                    .sign(algoritmo);
        }catch (JWTCreationException exception){
            throw new RuntimeException("Erro ao gerar token JWT", exception);
        }
    }

    public String validarToken(String token){
        try{
            var algoritmo = Algorithm.HMAC512(secret);
            return JWT.require(algoritmo)
                    .withIssuer("EcoDesafio")
                    .build()
                    .verify(token)
                    .getSubject();
        }catch (JWTVerificationException e){
            throw new RuntimeException("Token inválido ou expirado",e);
        }
    }

    public Long getUserIdFromToken(String token) {
        try {
            DecodedJWT decodificado = JWT.decode(token);
            return decodificado.getClaim("id_Usuario").asLong();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao decodificar token", e);
        }
    }
}