package com.example.demo.Kapcsolat;

import java.util.List;

public class KapcsolatRuleDTO {
    private String target;
    private List<String> subjects;

    public KapcsolatRuleDTO() {}

    public KapcsolatRuleDTO(String target, List<String> subjects) {
        this.target = target;
        this.subjects = subjects;
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
    }

    public List<String> getSubjects() {
        return subjects;
    }

    public void setSubjects(List<String> subjects) {
        this.subjects = subjects;
    }
}