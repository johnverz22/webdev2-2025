package com.johnverz.webdev2.controller.api;

import com.johnverz.webdev2.dto.CarDTO;
import com.johnverz.webdev2.repository.CarRepository;
import com.johnverz.webdev2.repository.OwnerRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final OwnerRepository ownerRepository;
    private final CarRepository carRepository;

    public DashboardController(OwnerRepository ownerRepository, CarRepository carRepository){
        this.ownerRepository = ownerRepository;
        this.carRepository = carRepository;
    }

    // Stats endpoint
    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalCars", carRepository.count());
        stats.put("totalOwners", ownerRepository.count());

        // Count cars added this month
        LocalDateTime startOfMonth = LocalDateTime.now().withDayOfMonth(1);
        stats.put("carsThisMonth", carRepository.countByCreatedAtAfter(startOfMonth));
        stats.put("ownersThisMonth", ownerRepository.countByCreatedAtAfter(startOfMonth));

        return stats;
    }

    // Cars by make
    @GetMapping("/cars-by-make")
    public List<Map<String, Object>> getCarsByMake() {
        List<Object[]> results = carRepository.countByMake();
        return results.stream()
                .map(row -> Map.of(
                        "make", row[0],
                        "count", row[1]
                ))
                .collect(Collectors.toList());
    }

    // Cars by year
    @GetMapping("/cars-by-year")
    public List<Map<String, Object>> getCarsByYear() {
        List<Object[]> results = carRepository.countByYear();
        return results.stream()
                .map(row -> Map.of(
                        "year", row[0],
                        "count", row[1]
                ))
                .collect(Collectors.toList());
    }

    // Cars by color
    @GetMapping("/cars-by-color")
    public List<Map<String, Object>> getCarsByColor() {
        List<Object[]> results = carRepository.countByColor();
        return results.stream()
                .limit(8) // Top 8 colors
                .map(row -> Map.of(
                        "color", row[0],
                        "count", row[1]
                ))
                .collect(Collectors.toList());
    }

    // Recent cars
    @GetMapping("/recent-cars")
    public List<CarDTO> getRecentCars(@RequestParam(defaultValue = "5") int limit) {
        return carRepository.findTop5ByOrderByCreatedAtDesc()
                .stream()
                .map(car -> {
                    CarDTO carDTO = new CarDTO();
                    carDTO.setId(car.getId());
                    carDTO.setCreatedAt(car.getCreatedAt());
                    carDTO.setColor(car.getColor());
                    carDTO.setMake(car.getMake());
                    carDTO.setModel(car.getModel());
                    carDTO.setYear(car.getYear());
                    carDTO.setOwnerId(car.getOwner() != null ? car.getOwner().getId() : null);
                    carDTO.setPlateNo(car.getPlateNo());
                    return carDTO;
                })
                .collect(Collectors.toList());
    }
}