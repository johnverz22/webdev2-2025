package com.johnverz.webdev2.controller.api;

import com.johnverz.webdev2.dto.CarDTO;
import com.johnverz.webdev2.dto.CarOwnerResponse;
import com.johnverz.webdev2.dto.OwnerDTO;
import com.johnverz.webdev2.model.Car;
import com.johnverz.webdev2.model.Owner;
import com.johnverz.webdev2.service.CarService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class CarController {
    private final CarService carService;

    public CarController(CarService carService) {
        this.carService = carService;
    }

    //localhost:8000/api/cars
    //disabled to use routes with pagination
//    @GetMapping("/cars")
//    public List<Car> getAllCars() {
//        return carService.findAll();
//    }

    @PostMapping("/cars")
    public ResponseEntity<?> newCar(@Valid @ModelAttribute CarDTO car, BindingResult bindingResult) {
        // Server-side validation
        if(bindingResult.hasErrors()) {
            Map<String, String> errors = new HashMap<>();

            bindingResult.getFieldErrors().forEach(error ->
                    errors.put(error.getField(), error.getDefaultMessage())
            );

            return ResponseEntity.badRequest().body(errors);
        }

        //if validation succeeds, save car
        return ResponseEntity.ok(carService.save(car));
    }

    @PutMapping("/cars/{id}")
    public Car updateCar(@PathVariable int id, @Valid @RequestBody CarDTO car) {
        Car updateCar = carService.findById(id);
        if (updateCar == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Car with ID " + id + " not found.");
        }
        return carService.updateCar(updateCar, car);
    }

    @DeleteMapping("/cars/{id}")
    public void deleteCar(@PathVariable int id) {
        if (carService.findById(id) == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Car with ID " + id + " not found.");
        }
        carService.deleteCar(id);
    }

    //Change car owner
    @PutMapping("/cars/{carId}/owner")
    public ResponseEntity<String> updateCarOwner(
            @PathVariable int carId,
            @RequestParam(required = false) Integer ownerId
    ) {
        try {

            carService.changeOwner(carId, ownerId);

            return ResponseEntity.ok("Car owner updated successfully.");

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating owner: " + e.getMessage());
        }
    }

    /** This will return a paginated dat of all Cars */
    @GetMapping("/cars")
    public ResponseEntity<Page<CarOwnerResponse>> fetchAllCarOwners(@RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<CarOwnerResponse> carPage = carService.findAll(pageable);
        return ResponseEntity.ok(carPage);
    }


    @GetMapping("/owner-list")
    public List<Owner> getOwners(){
        return carService.findAllOwners();
    }
}