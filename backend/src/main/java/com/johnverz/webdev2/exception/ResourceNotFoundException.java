package com.johnverz.webdev2.exception;

public class ResourceNotFoundException extends RuntimeException{
    public ResourceNotFoundException(String resource, int id){
        super(resource + " with the id " + id + " does not exist");
    }
}
