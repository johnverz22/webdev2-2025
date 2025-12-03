package com.johnverz.webdev1_g1.dto;

public class CarOwnerDTO {
    private int id;
    private String model;
    private String make;
    private String plateNo;
    private Integer ownerId;
    private String ownerFullname;

    public CarOwnerDTO(int id, String model, String make, String plateNo, Integer ownerId, String ownerFullname) {
        this.id = id;
        this.model = model;
        this.make = make;
        this.plateNo = plateNo;
        this.ownerId = ownerId;
        this.ownerFullname = ownerFullname;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getMake() {
        return make;
    }

    public void setMake(String make) {
        this.make = make;
    }

    public String getPlateNo() {
        return plateNo;
    }

    public void setPlateNo(String plateNo) {
        this.plateNo = plateNo;
    }

    public String getOwnerFullname() {
        return ownerFullname;
    }

    public void setOwnerFullname(String ownerFullname) {
        this.ownerFullname = ownerFullname;
    }

    public Integer getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(Integer ownerId) {
        this.ownerId = ownerId;
    }
}
