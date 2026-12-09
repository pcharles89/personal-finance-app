package com.finance.financeapi.mapper;

import com.finance.financeapi.dto.TransactionRequest;
import com.finance.financeapi.dto.TransactionResponse;
import com.finance.financeapi.entity.Transaction;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface TransactionMapper {

    Transaction toEntity(TransactionRequest request);

    TransactionResponse toResponse(Transaction transaction);

    List<TransactionResponse> toResponseList(List<Transaction> transactions);
}
