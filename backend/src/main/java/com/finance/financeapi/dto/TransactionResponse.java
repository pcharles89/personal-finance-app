package com.finance.financeapi.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionResponse(
        Long id,
        BigDecimal amount,
        String merchant,
        LocalDate date,
        String category
) {
}
