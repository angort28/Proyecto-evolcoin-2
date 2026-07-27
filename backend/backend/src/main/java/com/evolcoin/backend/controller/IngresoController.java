package com.evolcoin.backend.controller;

import com.evolcoin.backend.entity.Ingreso;
import com.evolcoin.backend.repository.IngresoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ingresos")
@CrossOrigin(origins = {
        "http://localhost:5174",
        "http://localhost:5175"
})
public class IngresoController {

    private final IngresoRepository repository;

    public IngresoController(IngresoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Ingreso> listar() {
        return repository.findAll();
    }

    @PostMapping
    public Ingreso guardar(@RequestBody Ingreso ingreso) {

        System.out.println("ENTRÓ AL MÉTODO GUARDAR INGRESO");

        return repository.save(ingreso);
    }

    @DeleteMapping("/{id}")
public void eliminar(@PathVariable Long id) {
    repository.deleteById(id);
}

@PutMapping("/{id}")
public Ingreso actualizar(@PathVariable Long id, @RequestBody Ingreso ingresoActualizado) {

    Ingreso ingreso = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Ingreso no encontrado"));

    ingreso.setConcepto(ingresoActualizado.getConcepto());
    ingreso.setValor(ingresoActualizado.getValor());
    ingreso.setFecha(ingresoActualizado.getFecha());

    return repository.save(ingreso);
}
}
