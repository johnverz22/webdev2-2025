
package com.johnverz.webdev1_g1.repository;

import com.johnverz.webdev1_g1.dto.CarOwnerDTO;
import com.johnverz.webdev1_g1.dto.CarOwnerResponse;
import com.johnverz.webdev1_g1.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CarRepository extends JpaRepository<Car, Integer> {
    @Query("SELECT new com.johnverz.webdev1_g1.dto.CarOwnerDTO (c.id, c.make, c.model, c.plateNo, o.id, concat(o.firstName, ' ', o.lastName)) from Car c LEFT JOIN c.owner o")
    List<CarOwnerDTO> findAllCarWithOwners();

    @Query("""
         Select new com.johnverz.webdev1_g1.dto.CarOwnerResponse(
                c.id,c.make, c.model, o.id, concat(o.firstName,' ', o.lastName)
         ) 
         From Car c 
         LEFT JOIN c.owner o
          """)
    List<CarOwnerResponse> getCarsWithOwners();

}
