package com.pbr6.ecodesafio.filters;

import com.pbr6.ecodesafio.repository.LoginRepository;
import com.pbr6.ecodesafio.service.TokenService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;


@Component
public class SecurityFilter extends OncePerRequestFilter {

  @Autowired private TokenService tokenService;
  @Autowired private LoginRepository repository;

  @Override
  protected void doFilterInternal(
      HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
      throws ServletException, IOException {
      // Ignora requisições OPTIONS (preflight CORS)
      if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
        filterChain.doFilter(request, response);
        return;
    }
      if ("/login".equalsIgnoreCase(request.getRequestURI())){
          filterChain.doFilter(request, response);
            return;
      }

    var token = recuperaToken(request);
    if (token != null && !token.isEmpty()) {
      String subject = tokenService.validarToken(token);
      var usuario = repository.findByEmail((subject));

      var authentication =
          new UsernamePasswordAuthenticationToken(usuario, null, usuario.getAuthorities());
      SecurityContextHolder.getContext().setAuthentication(authentication);
    }
    filterChain.doFilter(request, response);
  }

  private String recuperaToken(HttpServletRequest request) {
    String authorizationHeader = request.getHeader("Authorization");
    if (authorizationHeader != null) return authorizationHeader.substring(7);
    return null;
  }
}
