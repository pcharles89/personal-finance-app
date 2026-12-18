package com.finance.financeapi.controller;

import com.finance.financeapi.dto.TransactionRequest;
import com.finance.financeapi.dto.TransactionResponse;
import com.finance.financeapi.service.TransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @GetMapping
    public List<TransactionResponse> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    @PostMapping
    public TransactionResponse createTransaction(@RequestBody @Valid TransactionRequest request) {
        return transactionService.saveTransaction(request);
    }

    @DeleteMapping("/{id}")
    public void deleteTransaction(@PathVariable Long id) {
        transactionService.deleteTransaction(id);
    }

    @PutMapping("/{id}")
    public void updateTransaction(
            @PathVariable Long id,
            @RequestBody TransactionRequest request) {

        transactionService.updateTransaction(id, request);
    }

}
