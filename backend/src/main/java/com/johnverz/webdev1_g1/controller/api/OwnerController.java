package com.johnverz.webdev1_g1.controller.api;


import com.johnverz.webdev1_g1.dto.OwnerDTO;
import com.johnverz.webdev1_g1.model.Car;
import com.johnverz.webdev1_g1.model.Owner;
import com.johnverz.webdev1_g1.repository.OwnerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/owners")
public class OwnerController {

    @Autowired
    private OwnerRepository ownerRepository;

    // GET: Fetch Paginated Owners
    @GetMapping
    public ResponseEntity<Page<OwnerDTO>> getOwners(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("lastName").ascending());
        Page<Owner> ownerPage = ownerRepository.findAll(pageable);

        // Convert Entity to DTO
        Page<OwnerDTO> dtoPage = ownerPage.map(this::convertToDto);
        return ResponseEntity.ok(dtoPage);
    }

    // POST: Create (Save) Owner
    @PostMapping
    public ResponseEntity<OwnerDTO> createOwner(@RequestBody OwnerDTO ownerDto) {
        Owner owner = new Owner();
        owner.setFirstName(ownerDto.getFirstName());
        owner.setLastName(ownerDto.getLastName());
        owner.setEmail(ownerDto.getEmail());
        owner.setPhone(ownerDto.getPhone());

        Owner savedOwner = ownerRepository.save(owner);
        return ResponseEntity.ok(convertToDto(savedOwner));
    }

    // DELETE: Remove Owner
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOwner(@PathVariable Integer id) {
        if (!ownerRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        Owner owner = ownerRepository.findById(id).get();
        List<Car> cars = owner.getCars();
        for (Car car : cars) {
            car.setOwner(null);
        }

        ownerRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Helper: Entity -> DTO mapper
    private OwnerDTO convertToDto(Owner owner) {
        OwnerDTO dto = new OwnerDTO();
        dto.setId(owner.getId());
        dto.setFirstName(owner.getFirstName());
        dto.setLastName(owner.getLastName());
        dto.setEmail(owner.getEmail());
        dto.setPhone(owner.getPhone());
        return dto;
    }
}