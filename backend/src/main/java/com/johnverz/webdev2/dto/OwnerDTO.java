package com.johnverz.webdev2.dto;


import lombok.Data;

@Data
public class OwnerDTO {
    private Integer id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
}