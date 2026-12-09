package com.finance.financeapi.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionRequest(
        @NotNull
        @Positive
        @Digits(integer = 17, fraction = 2)
        BigDecimal amount,

        @NotBlank
        @Size(max = 150)
        String merchant,

        @NotNull
        LocalDate date,

        @NotBlank
        @Size(max = 50)
        String category
) {
}
