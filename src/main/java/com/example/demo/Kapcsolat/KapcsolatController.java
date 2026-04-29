package com.example.demo.Kapcsolat;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/kapcsolat")
public class KapcsolatController {

    private final KapcsolatService kapcsolatService;

    public KapcsolatController(KapcsolatService kapcsolatService) {
        this.kapcsolatService = kapcsolatService;
    }

    @GetMapping("/checkTarget")
    public boolean checkTarget(@RequestParam String targetKod, @RequestParam List<String> pdfCodes) {
        return kapcsolatService.isTargetSatisfied(targetKod, pdfCodes);
    }

    @GetMapping("/rules")
    public List<KapcsolatRuleDTO> getAllRules() {
        return kapcsolatService.getAllRules();
    }

    @PostMapping("/rules")
    public Kapcsolat addRule(@RequestBody KapcsolatRuleDTO dto) {
        return kapcsolatService.addKapcsolatRule(dto);
    }

    @GetMapping("/by-kod")
    public List<KapcsolatRuleDTO> getByKod(@RequestParam String kod) {
        return kapcsolatService.getKapcsolatokByKod(kod);
    }

}