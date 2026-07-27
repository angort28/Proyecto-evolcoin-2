package com.evolcoin.backend.controller;

import com.evolcoin.backend.entity.Gasto;
import com.evolcoin.backend.repository.GastoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/gastos")
@CrossOrigin(origins = "http://localhost:5174")
public class GastoController {

    private final GastoRepository repository;

    public GastoController(GastoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Gasto> listar() {
        return repository.findAll();
    }

    @PostMapping
    public Gasto guardar(@RequestBody Gasto gasto) {

        System.out.println("ENTRÓ AL MÉTODO GUARDAR GASTO");

        return repository.save(gasto);
    }

    @DeleteMapping("/{id}")
public void eliminar(@PathVariable Long id) {
    repository.deleteById(id);
}

@PutMapping("/{id}")
public Gasto actualizar(@PathVariable Long id, @RequestBody Gasto gastoActualizado) {

    Gasto gasto = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Gasto no encontrado"));

    gasto.setConcepto(gastoActualizado.getConcepto());
    gasto.setValor(gastoActualizado.getValor());
    gasto.setFecha(gastoActualizado.getFecha());

    return repository.save(gasto);
}
}