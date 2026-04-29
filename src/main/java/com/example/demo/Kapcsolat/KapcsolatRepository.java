package com.example.demo.Kapcsolat;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface KapcsolatRepository extends JpaRepository<Kapcsolat, Long> {

    List<Kapcsolat> findByTarget_Kod(String kod);

}
