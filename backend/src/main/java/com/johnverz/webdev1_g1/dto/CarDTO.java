package com.johnverz.webdev1_g1.dto;

import jakarta.validation.constraints.NotBlank;

public class CarDTO{

    @NotBlank(message ="Make is required")
    private String make;

    @NotBlank
    private String model;

    private int year;
    private String color;
    private Integer ownerId; // Optional - for assigning car to owner

    public String getMake() {
        return make;
    }

    public void setMake(String make) {
        this.make = make;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public Integer getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(Integer ownerId) {
        this.ownerId = ownerId;
    }
}