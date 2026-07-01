package com.anhtruong.example05.repository;

import java.util.List; // 🔹 THÊM DÒNG NÀY
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.anhtruong.example05.entity.Product;

@Repository
public interface ProductRepo extends JpaRepository<Product, Long> {

    Page<Product> findByProductNameLike(String keyword, Pageable pageDetails);

    Page<Product> findByCategoryCategoryId(Long categoryId, Pageable pageable);

    // 🔸 Top 4 sản phẩm có lượt xem cao nhất
    List<Product> findTop4ByOrderByViewsDesc();

    // 🔸 4 sản phẩm có lượt xem thấp nhất (sản phẩm mới)
    List<Product> findTop4ByOrderByViewsAsc();
}
