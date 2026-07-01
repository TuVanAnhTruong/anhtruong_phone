package com.anhtruong.example05.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.anhtruong.example05.entity.Content;

public interface ContentRepo extends JpaRepository<Content, Long> {
}