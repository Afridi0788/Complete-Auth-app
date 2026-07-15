package com.substring.auth.auth_app_backend.exceptions;

import com.substring.auth.auth_app_backend.dtos.ErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // Handles Resource Not Found
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleResourceNotFoundException(ResourceNotFoundException exception){
        // Correctly assigning the new object to a variable
        ErrorResponse response = new ErrorResponse(exception.getMessage(), HttpStatus.NOT_FOUND, 404);

        // Returning the 'response' variable, NOT the raw exception
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
    }

    // Handles Illegal Arguments (like your blank email check)
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ErrorResponse> handleIllegalArgumentException(IllegalArgumentException exception){
        ErrorResponse response = new ErrorResponse(exception.getMessage(), HttpStatus.BAD_REQUEST, 400);
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    // Handles Malformed JSON (like the array bracket issue we just fixed)
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponse> handleReadableException(HttpMessageNotReadableException exception) {
        ErrorResponse response = new ErrorResponse(
                "Malformed JSON request. Please check your request body format.",
                HttpStatus.BAD_REQUEST,
                400
        );
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    // Catch-All Handler (Traps any other weird errors and logs them)
//    @ExceptionHandler(Exception.class)
//    public ResponseEntity<ErrorResponse> handleAllExceptions(Exception exception) {
//        System.out.println("DEBUG: Caught an unhandled exception: " + exception.getClass().getName());
//        exception.printStackTrace();
//
//        ErrorResponse response = new ErrorResponse(
//                "Fallback caught error: " + exception.getMessage(),
//                HttpStatus.INTERNAL_SERVER_ERROR,
//                500
//        );
//        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
//    }
}