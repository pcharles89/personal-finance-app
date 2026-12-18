package com.finance.financeapi.service;

import com.finance.financeapi.dto.TransactionRequest;
import com.finance.financeapi.dto.TransactionResponse;
import com.finance.financeapi.entity.Transaction;
import com.finance.financeapi.mapper.TransactionMapper;
import com.finance.financeapi.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final TransactionMapper transactionMapper;

    public TransactionResponse saveTransaction(TransactionRequest request) {

        Transaction transaction = transactionMapper.toEntity(request);

        Transaction saved =  transactionRepository.save(transaction);

        return transactionMapper.toResponse(saved);
    }

    public List<TransactionResponse> getAllTransactions() {
        List<Transaction> transactions = transactionRepository.findAll();

        return transactionMapper.toResponseList(transactions);
    }

    public void deleteTransaction(Long id) {
        transactionRepository.deleteById(id);
    }

    public void updateTransaction(Long id, TransactionRequest request) {

        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        transaction.setMerchant(request.merchant());
        transaction.setAmount(request.amount());
        transaction.setCategory(request.category());
        transaction.setDate(request.date());

        transactionRepository.save(transaction);
    }
}
