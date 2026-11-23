package org.example.dto;

import java.util.List;

public record ProblemCompaniesResponse(
        Long id,
        String title,
        String difficulty,
        String link,
        List<String> companies
) {}
