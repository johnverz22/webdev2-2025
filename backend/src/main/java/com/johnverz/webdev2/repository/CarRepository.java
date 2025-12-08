
package com.johnverz.webdev2.repository;

import com.johnverz.webdev2.dto.CarOwnerResponse;
import com.johnverz.webdev2.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.time.LocalDateTime;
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

    @Query("SELECT c.make, COUNT(c) FROM Car c WHERE c.make IS NOT NULL GROUP BY c.make ORDER BY COUNT(c) DESC")
    List<Object[]> countByMake();

    @Query("SELECT c.year, COUNT(c) FROM Car c where c.year IS NOT NULL GROUP BY c.year ORDER BY c.year")
    List<Object[]> countByYear();

    @Query("SELECT c.color, COUNT(c) FROM Car c where c.color IS NOT NULL GROUP BY c.color ORDER BY COUNT(c) DESC")
    List<Object[]> countByColor();

    List<Car> findTop5ByOrderByCreatedAtDesc();

    long countByCreatedAtAfter(LocalDateTime date);

}
