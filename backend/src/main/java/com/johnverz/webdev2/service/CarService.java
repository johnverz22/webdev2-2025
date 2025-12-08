package com.johnverz.webdev2.service;

import com.johnverz.webdev2.dto.CarDTO;
import com.johnverz.webdev2.dto.CarOwnerResponse;
import com.johnverz.webdev2.model.Car;
import com.johnverz.webdev2.model.Owner;
import com.johnverz.webdev2.repository.CarRepository;
import com.johnverz.webdev2.repository.OwnerRepository;
import jakarta.validation.ValidationException;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;


import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Service
public class CarService {
    private final OwnerRepository ownerRepository;
    private final CarRepository carRepository;

    public CarService(OwnerRepository ownerRepository, CarRepository carRepository){
        this.ownerRepository = ownerRepository;
        this.carRepository = carRepository;
    }

    public List<Car> findAll(){
        return carRepository.findAll();
    }
    public Page<CarOwnerResponse> findAll(Pageable pageable){
        Page<Car> carPage = carRepository.findAll(pageable);

        //Server -> Client: entity to dto
        Page<CarOwnerResponse> dtoPage = carPage.map(car -> {
            CarOwnerResponse dto = new CarOwnerResponse(
                    car.getId(),
                    car.getPlateNo(),
                    car.getMake(),
                    car.getModel(),
                    car.getOwner() != null ? car.getOwner().getId() : null,
                    car.getOwner() != null ? car.getOwner().getFullName() : null, car.getPicturePath());
            return dto;
        });

        return dtoPage;
    }

    public List<Owner> findAllOwners(){
        return ownerRepository.findAll();
    }


    public Car findById(int id){
        return carRepository.findById(id).orElse(null);
    }

    public Car save(CarDTO carDTO){
        // Handle file upload
        String picturePath = null;
        if (carDTO.getPicture() != null && !carDTO.getPicture().isEmpty()) {
            // Validate file type
            String contentType = carDTO.getPicture().getContentType();
            if (!Arrays.asList("image/jpeg", "image/jpg", "image/png", "image/gif")
                    .contains(contentType)) {
                throw new ValidationException("Invalid file type");
            }

            // Validate file size (5MB)
            if (carDTO.getPicture().getSize() > 5 * 1024 * 1024) {
                throw new ValidationException("File size exceeds 5MB");
            }

            // Save file
            String uploadDir = "uploads/cars/";
            String fileName = UUID.randomUUID().toString() + "_" + carDTO.getPicture().getOriginalFilename();
            Path uploadPath = Paths.get(uploadDir);

            try {
                if (!Files.exists(uploadPath)) {
                    Files.createDirectories(uploadPath);
                }

                Path filePath = uploadPath.resolve(fileName);
                Files.copy(carDTO.getPicture().getInputStream(), filePath);
                picturePath = "cars/" + fileName;
            }catch (IOException e){
                System.out.println(e.getMessage());
            }
        }
        //Client -> Server: dto to entity
        //Server -> Client: entity to dto
        Car newCar = new Car();
        newCar.setModel(carDTO.getModel());
        newCar.setPlateNo(carDTO.getPlateNo());
        newCar.setYear(carDTO.getYear());
        newCar.setColor(carDTO.getColor());
        newCar.setMake(carDTO.getMake());
        newCar.setPicturePath(picturePath);
        
        // Assign owner if ownerId is provided
        if (carDTO.getOwnerId() != null) {
            Owner owner = ownerRepository.findById(carDTO.getOwnerId()).orElse(null);
            newCar.setOwner(owner);
        }
        
        return carRepository.save(newCar);
    }

    public Car updateCar(Car car, CarDTO carDTO){
        car.setModel(carDTO.getModel());
        car.setYear(carDTO.getYear());
        car.setColor(carDTO.getColor());
        car.setMake(carDTO.getMake());
        
        // Update owner if ownerId is provided
        if (carDTO.getOwnerId() != null) {
            Owner owner = ownerRepository.findById(carDTO.getOwnerId()).orElse(null);
            car.setOwner(owner);
        } else {
            car.setOwner(null); // Remove owner if ownerId is null
        }
        
        return carRepository.save(car);
    }

    public void changeOwner(int carId, Integer ownerId){
        Car car = this.findById(carId);
        if(car != null){
            if(ownerId != null){
                car.setOwner(ownerRepository.findById(ownerId).orElse(null));
            }else{
                car.setOwner(null); //un-assign a car to an owner
            }
            carRepository.save(car);
        }
    }

    public List<CarOwnerResponse> getAllCarsWithOwners(){
        return carRepository.getCarsWithOwners();
    }
    public void deleteCar(int id){
        carRepository.deleteById(id);
    }

    public void saveOwner(Owner owner){
        ownerRepository.save(owner);
    }
}
