package com.example.demo.Kapcsolat;

import com.example.demo.Tantargy.Tantargy;
import com.example.demo.Tantargy.TantargyRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class KapcsolatService {

    private final KapcsolatRepository kapcsolatRepository;
    private final TantargyRepository tantargyRepository;

    public KapcsolatService(KapcsolatRepository kapcsolatRepository, TantargyRepository tantargyRepository) {
        this.kapcsolatRepository = kapcsolatRepository;
        this.tantargyRepository = tantargyRepository;
    }


    public List<KapcsolatRuleDTO> getAllRules() {
        List<Kapcsolat> allRules = kapcsolatRepository.findAll();
        List<KapcsolatRuleDTO> dtos = new ArrayList<>();

        for (Kapcsolat k : allRules) {
            List<String> subjects = new ArrayList<>();
            for (KapcsolatTantargy kt : k.getRequiredSubjects()) {
                subjects.add(kt.getTantargy().getKod());
            }
            dtos.add(new KapcsolatRuleDTO(k.getTarget().getKod(), subjects));
        }

        return dtos;
    }


    public boolean matchesRule(Kapcsolat rule, List<String> pdfCodes) {
        for (KapcsolatTantargy req : rule.getRequiredSubjects()) {
            if (!pdfCodes.contains(req.getTantargy().getKod())) {
                return false;
            }
        }
        return true;
    }


    public int countCompatibleRules(List<Kapcsolat> rules, List<String> pdfCodes) {
        int count = 0;
        for (Kapcsolat rule : rules) {
            if (matchesRule(rule, pdfCodes)) {
                count++;
            }
        }
        return count;
    }


    public boolean isTargetSatisfied(String targetKod, List<String> pdfCodes) {
        List<Kapcsolat> rules = kapcsolatRepository.findByTarget_Kod(targetKod);
        for (Kapcsolat rule : rules) {
            if (matchesRule(rule, pdfCodes)) return true;
        }
        return false;
    }

    public Kapcsolat addKapcsolatRule(KapcsolatRuleDTO dto) {

        Tantargy target = tantargyRepository.findById(dto.getTarget())
                .orElseThrow(() -> new RuntimeException("Target not found"));

        Kapcsolat kapcsolat = new Kapcsolat();
        kapcsolat.setTarget(target);

        List<KapcsolatTantargy> required = dto.getSubjects().stream()
                .map(kod -> {
                    Tantargy t = tantargyRepository.findById(kod)
                            .orElseThrow(() -> new RuntimeException("Subject not found: " + kod));

                    KapcsolatTantargy kt = new KapcsolatTantargy();
                    kt.setKapcsolat(kapcsolat);
                    kt.setTantargy(t);
                    return kt;
                })
                .toList();

        kapcsolat.setRequiredSubjects(required);

        return kapcsolatRepository.save(kapcsolat);
    }

    public List<KapcsolatRuleDTO> getKapcsolatokByKod(String kod) {

        List<Kapcsolat> kapcsolatok = kapcsolatRepository.findByTarget_Kod(kod);

        return kapcsolatok.stream()
                .map(k -> new KapcsolatRuleDTO(
                        k.getTarget().getKod(),
                        k.getRequiredSubjects()
                                .stream()
                                .map(r -> r.getTantargy().getKod())
                                .toList()
                ))
                .toList();
    }


}