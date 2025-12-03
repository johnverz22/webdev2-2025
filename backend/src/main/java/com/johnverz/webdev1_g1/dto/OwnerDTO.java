package com.johnverz.webdev1_g1.dto;


import lombok.Data;

@Data
public class OwnerDTO {
    private Integer id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
}