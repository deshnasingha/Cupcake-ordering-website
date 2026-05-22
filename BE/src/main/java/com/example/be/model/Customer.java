package com.example.be.model;

import org.springframework.data.annotation.Id;

public class Customer {
    @Id
    private Long id;
    private String first_name;
    private String last_name;
    private Integer num_chocolate;
    private Integer num_vanilla;
    private Integer num_strawberry;

    public Long getId(){
        return id;
    }

    public void setId(Long id){
        this.id = id;
    }

    public String getFirst_name() {
        return first_name;
    }

    public void setFirst_name(String first_name){
        this.first_name = first_name;
    }

    public String getLast_name(){
        return last_name;
    }

    public void setLast_name(String last_name){
        this.last_name = last_name;
    }

    public Integer getNum_chocolate(){
        return num_chocolate;
    }

    public void setNum_chocolate(Integer num_chocolate){
        this.num_chocolate = num_chocolate;
    }

    public Integer getNum_vanilla(){
        return num_vanilla;
    }

    public void setNum_vanilla(Integer num_vanilla){
        this.num_vanilla = num_vanilla;
    }

    public Integer getNum_strawberry(){
        return num_strawberry;
    }

    public void setNum_strawberry(Integer num_strawberry){
        this.num_strawberry = num_strawberry;
    }

}