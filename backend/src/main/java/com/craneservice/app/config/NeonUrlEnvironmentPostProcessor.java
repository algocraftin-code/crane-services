package com.craneservice.app.config;

import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
import org.springframework.boot.env.EnvironmentPostProcessor;
import org.springframework.boot.SpringApplication;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;

/**
 * Converts a Neon/cloud {@code DATABASE_URL} (postgresql://user:pass@host/db?sslmode=require)
 * into Spring Datasource properties automatically when {@code SPRING_DATASOURCE_URL} is not set.
 */
public class NeonUrlEnvironmentPostProcessor implements EnvironmentPostProcessor {

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment env, SpringApplication application) {
        if (env.containsProperty("SPRING_DATASOURCE_URL")) {
            return;
        }
        String raw = env.getProperty("DATABASE_URL");
        if (raw == null || raw.isBlank()) {
            return;
        }

        String normalized = raw.strip();
        if (normalized.startsWith("jdbc:")) {
            Map<String, Object> props = new HashMap<>();
            props.put("spring.datasource.url", normalized);
            if (normalized.startsWith("jdbc:postgresql:")) {
                props.put("spring.datasource.driver-class-name", "org.postgresql.Driver");
            }
            env.getPropertySources().addFirst(new MapPropertySource("neonUrl", props));
            return;
        }

        if (!normalized.startsWith("postgres://") && !normalized.startsWith("postgresql://")) {
            return;
        }

        URI uri = URI.create(normalized);
        int port = uri.getPort() > 0 ? uri.getPort() : 5432;
        String query = uri.getRawQuery() != null && !uri.getRawQuery().isBlank()
                ? "?" + uri.getRawQuery()
                : "?sslmode=require";
        String jdbcUrl = "jdbc:postgresql://" + uri.getHost() + ":" + port + uri.getRawPath() + query;

        Map<String, Object> props = new HashMap<>();
        props.put("spring.datasource.url", jdbcUrl);
        props.put("spring.datasource.driver-class-name", "org.postgresql.Driver");
        if (uri.getRawUserInfo() != null && !uri.getRawUserInfo().isBlank()) {
            String[] parts = uri.getRawUserInfo().split(":", 2);
            props.put("spring.datasource.username", decode(parts[0]));
            if (parts.length > 1) {
                props.put("spring.datasource.password", decode(parts[1]));
            }
        }
        env.getPropertySources().addFirst(new MapPropertySource("neonUrl", props));
    }

    private static String decode(String value) {
        return URLDecoder.decode(value, StandardCharsets.UTF_8);
    }
}
