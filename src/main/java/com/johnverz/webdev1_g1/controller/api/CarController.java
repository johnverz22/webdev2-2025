package com.johnverz.webdev1_g1.controller.api;

import java.util.List;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.johnverz.webdev1_g1.model.Car;
import com.johnverz.webdev1_g1.repository.CarRepository;
import org.springframework.web.bind.annotation.GetMapping;


@RestController
@RequestMapping("/api")
public class CarController {
    private final CarRepository repository;

    public CarController(CarRepository repository){
        this.repository = repository;
    }


    
    @GetMapping("/cars")
    public List<Car> getAllCars(){
        return repository.findAll();
    }
}
