package com.example.demo.Kapcsolat;

import com.example.demo.Tantargy.Tantargy;
import jakarta.persistence.*;

@Entity
@Table(name = "kapcsolat_tantargy")
public class KapcsolatTantargy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "kapcsolat_id")
    private Kapcsolat kapcsolat;

    @ManyToOne
    @JoinColumn(name = "subject_kod", referencedColumnName = "kod")
    private Tantargy tantargy;

    public KapcsolatTantargy() {}

    public Long getId() {
        return id;
    }

    public Kapcsolat getKapcsolat() {
        return kapcsolat;
    }

    public void setKapcsolat(Kapcsolat kapcsolat) {
        this.kapcsolat = kapcsolat;
    }

    public Tantargy getTantargy() {
        return tantargy;
    }

    public void setTantargy(Tantargy tantargy) {
        this.tantargy = tantargy;
    }
}