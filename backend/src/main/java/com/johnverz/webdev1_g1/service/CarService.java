package com.johnverz.webdev1_g1.service;

import com.johnverz.webdev1_g1.dto.CarDTO;
import com.johnverz.webdev1_g1.dto.CarOwnerDTO;
import com.johnverz.webdev1_g1.dto.CarOwnerResponse;
import com.johnverz.webdev1_g1.model.Car;
import com.johnverz.webdev1_g1.model.Owner;
import com.johnverz.webdev1_g1.repository.CarRepository;
import com.johnverz.webdev1_g1.repository.OwnerRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarService {
    private final CarRepository repository;
    private final OwnerRepository ownerRepository;

    public CarService(CarRepository repository, OwnerRepository ownerRepository){
        this.repository = repository;
        this.ownerRepository = ownerRepository;
    }

    public List<Car> findAll(){
        return repository.findAll();
    }

    public List<Owner> findAllOwners(){
        return ownerRepository.findAll();
    }

    public List<CarOwnerDTO> findAllwithOwners(){
        return repository.findAllCarWithOwners();
    }

    public Car findById(int id){
        return repository.findById(id).orElse(null);
    }

    public Car save(CarDTO carDTO){
        Car newCar = new Car();
        newCar.setModel(carDTO.getModel());
        newCar.setYear(carDTO.getYear());
        newCar.setColor(carDTO.getColor());
        newCar.setMake(carDTO.getMake());
        
        // Assign owner if ownerId is provided
        if (carDTO.getOwnerId() != null) {
            Owner owner = ownerRepository.findById(carDTO.getOwnerId()).orElse(null);
            newCar.setOwner(owner);
        }
        
        return repository.save(newCar);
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
        
        return repository.save(car);
    }

    public void changeOwner(int carId, Integer ownerId){
        Car car = this.findById(carId);
        if(car != null){
            if(ownerId != null){
                car.setOwner(ownerRepository.findById(ownerId).orElse(null));
            }else{
                car.setOwner(null); //un-assign a car to an owner
            }
            repository.save(car);
        }
    }

    public List<CarOwnerResponse> getAllCarsWithOwners(){
        return repository.getCarsWithOwners();
    }
    public void deleteCar(int id){
        repository.deleteById(id);
    }

    public void saveOwner(Owner owner){
        ownerRepository.save(owner);
    }
}
