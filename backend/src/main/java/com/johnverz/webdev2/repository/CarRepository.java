
package com.johnverz.webdev2.repository;

import com.johnverz.webdev2.dto.CarOwnerResponse;
import com.johnverz.webdev2.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CarRepository extends JpaRepository<Car, Integer> {

    @Query("""
         Select new com.johnverz.webdev2.dto.CarOwnerResponse(
                c.id, c.plateNo,c.make, c.model, o.id, concat(o.firstName,' ', o.lastName), c.picturePath
         ) 
         From Car c 
         LEFT JOIN c.owner o
          """)
    List<CarOwnerResponse> getCarsWithOwners();

}
