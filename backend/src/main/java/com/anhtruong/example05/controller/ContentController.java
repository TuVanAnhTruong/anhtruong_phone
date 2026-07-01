package com.anhtruong.example05.controller;

import com.anhtruong.example05.entity.Content;
import com.anhtruong.example05.repository.ContentRepo;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public/contents")
@CrossOrigin(origins = "http://localhost:3000")
//@CrossOrigin(origins = "*") // Cho phép React frontend truy cập
public class ContentController {

    private final ContentRepo contentRepository;

    public ContentController(ContentRepo contentRepository) {
        this.contentRepository = contentRepository;
    }

    // Lấy danh sách content
    @GetMapping
    public List<Content> getAllContents() {
        return contentRepository.findAll();
    }

    // Lấy chi tiết 1 content
    @GetMapping("/{id}")
    public Content getContentById(@PathVariable Long id) {
        return contentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy content"));
    }

    // Tạo mới content
    @PostMapping
    public Content createContent(@RequestBody Content content) {
        return contentRepository.save(content);
    }

    // Cập nhật content
    @PutMapping("/{id}")
    public Content updateContent(@PathVariable Long id, @RequestBody Content newContent) {
        return contentRepository.findById(id)
                .map(c -> {
                    c.setTitle(newContent.getTitle());
                    c.setBody(newContent.getBody());
                    return contentRepository.save(c);
                })
                .orElseThrow(() -> new RuntimeException("Không tìm thấy content"));
    }

    // Xóa content
    @DeleteMapping("/{id}")
    public void deleteContent(@PathVariable Long id) {
        contentRepository.deleteById(id);
    }
}

