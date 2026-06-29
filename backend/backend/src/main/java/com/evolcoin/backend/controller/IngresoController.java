package com.evolcoin.backend.controller;

import com.evolcoin.backend.entity.Ingreso;
import com.evolcoin.backend.repository.IngresoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ingresos")
@CrossOrigin(origins = "http://localhost:5173")
public class IngresoController {

    @Autowired
    private IngresoRepository repository;

    @GetMapping
    public List<Ingreso> listar() {
        return repository.findAll();
    }

    @PostMapping
    public Ingreso guardar(@RequestBody Ingreso ingreso) {
        return repository.save(ingreso);
    }

}
