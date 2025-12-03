package com.johnverz.webdev1_g1;

import com.johnverz.webdev1_g1.model.Owner;
import com.johnverz.webdev1_g1.service.CarService;
import com.johnverz.webdev1_g1.util.DbTester;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class Webdev1G1Application {

	public static void main(String[] args) {
		SpringApplication.run(Webdev1G1Application.class, args);

	}


}
