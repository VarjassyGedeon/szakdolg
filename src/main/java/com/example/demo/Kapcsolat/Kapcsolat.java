package com.example.demo.Kapcsolat;
import com.example.demo.Tantargy.Tantargy;
import jakarta.persistence.*;
import java.util.List;
import java.util.ArrayList;

@Entity
@Table(name = "kapcsolat")
public class Kapcsolat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "target_kod", referencedColumnName = "kod")
    private Tantargy target;

    @OneToMany(
            mappedBy = "kapcsolat",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<KapcsolatTantargy> requiredSubjects = new ArrayList<>();

    public Kapcsolat() {}

    public Long getId() {
        return id;
    }

    public Tantargy getTarget() {
        return target;
    }

    public void setTarget(Tantargy target) {
        this.target = target;
    }

    public List<KapcsolatTantargy> getRequiredSubjects() {
        return requiredSubjects;
    }

    public void setRequiredSubjects(List<KapcsolatTantargy> requiredSubjects) {
        this.requiredSubjects = requiredSubjects;
    }

    public void addRequiredSubject(KapcsolatTantargy kt) {
        requiredSubjects.add(kt);
        kt.setKapcsolat(this);
    }
}