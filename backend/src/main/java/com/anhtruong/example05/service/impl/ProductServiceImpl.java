package com.anhtruong.example05.service.impl;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.anhtruong.example05.entity.Cart;
import com.anhtruong.example05.entity.Category;
import com.anhtruong.example05.entity.Product;
import com.anhtruong.example05.exceptions.APIException;
import com.anhtruong.example05.exceptions.ResourceNotFoundException;
import com.anhtruong.example05.payloads.CartDTO;
import com.anhtruong.example05.payloads.CategoryDTO;
import com.anhtruong.example05.payloads.ProductDTO;
import com.anhtruong.example05.payloads.ProductResponse;
import com.anhtruong.example05.repository.CartRepo;
import com.anhtruong.example05.repository.CategoryRepo;
import com.anhtruong.example05.repository.ProductRepo;
import com.anhtruong.example05.service.CartService;
import com.anhtruong.example05.service.FileService;
import com.anhtruong.example05.service.ProductService;

import jakarta.transaction.Transactional;

@Transactional
@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepo productRepo;

    @Autowired
    private CategoryRepo categoryRepo;

    @Autowired
    private CartRepo cartRepo;

    @Autowired
    private CartService cartService;

    @Autowired
    private FileService fileService;

    @Autowired
    private ModelMapper modelMapper;

    @Value("${project.image}")
    private String path;

    // ✅ ADD PRODUCT
    @Override
    public ProductDTO addProduct(Long categoryId, Product product) {
        Category category = categoryRepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "categoryId", categoryId));

        boolean isProductNotPresent = category.getProducts().stream()
                .noneMatch(p -> p.getProductName().equalsIgnoreCase(product.getProductName())
                        && p.getDescription().equalsIgnoreCase(product.getDescription()));

        if (!isProductNotPresent) {
            throw new APIException("Product already exists!");
        }

        product.setImage("Default.png");
        product.setCategory(category);
        double specialPrice = product.getPrice() - ((product.getDiscount() * 0.01) * product.getPrice());
        product.setSpecialPrice(specialPrice);

        Product savedProduct = productRepo.save(product);
        return modelMapper.map(savedProduct, ProductDTO.class);
    }

    // ✅ GET ALL PRODUCTS
    @Override
    public ProductResponse getAllProducts(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sort = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sort);
        Page<Product> pageProducts = productRepo.findAll(pageDetails);

        List<ProductDTO> productDTOs = pageProducts.getContent()
                .stream()
                .map(p -> modelMapper.map(p, ProductDTO.class))
                .collect(Collectors.toList());

        ProductResponse response = new ProductResponse();
        response.setContent(productDTOs);
        response.setPageNumber(pageProducts.getNumber());
        response.setPageSize(pageProducts.getSize());
        response.setTotalElements(pageProducts.getTotalElements());
        response.setTotalPages(pageProducts.getTotalPages());
        response.setLastPage(pageProducts.isLast());

        return response;
    }

    // ✅ GET PRODUCT BY ID
    @Override
    public ProductDTO getProductById(Long productId) {
        Product product = productRepo.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));
        return modelMapper.map(product, ProductDTO.class);
    }

    // ✅ SEARCH BY CATEGORY
    @Override
    public ProductResponse searchByCategory(Long categoryId, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sort = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(pageNumber, pageSize, sort);
        Page<Product> pageProducts = productRepo.findByCategoryCategoryId(categoryId, pageable);

        List<ProductDTO> productDTOs = pageProducts.getContent()
                .stream()
                .map(p -> modelMapper.map(p, ProductDTO.class))
                .collect(Collectors.toList());

        ProductResponse response = new ProductResponse();
        response.setContent(productDTOs);
        response.setPageNumber(pageProducts.getNumber());
        response.setPageSize(pageProducts.getSize());
        response.setTotalElements(pageProducts.getTotalElements());
        response.setTotalPages(pageProducts.getTotalPages());
        response.setLastPage(pageProducts.isLast());

        return response;
    }

    // ✅ UPDATE PRODUCT
    @Override
    public ProductDTO updateProduct(Long productId, Product product) {
        Product productFromDB = productRepo.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));

        product.setImage(productFromDB.getImage());
        product.setProductId(productId);
        product.setCategory(productFromDB.getCategory());
        double specialPrice = product.getPrice() - ((product.getDiscount() * 0.01) * product.getPrice());
        product.setSpecialPrice(specialPrice);

        Product savedProduct = productRepo.save(product);

        // ✅ Update carts that contain this product
        List<Cart> carts = cartRepo.findCartsByProductId(productId);
        carts.forEach(cart -> cartService.updateProductInCarts(cart.getCartId(), productId));

        return modelMapper.map(savedProduct, ProductDTO.class);
    }

    // ✅ UPDATE PRODUCT IMAGE
    @Override
    public ProductDTO updateProductImage(Long productId, MultipartFile image) throws IOException {
        Product productFromDB = productRepo.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));

        String fileName = fileService.uploadImage(path, image);
        productFromDB.setImage(fileName);

        Product updatedProduct = productRepo.save(productFromDB);
        return modelMapper.map(updatedProduct, ProductDTO.class);
    }

    // ✅ SEARCH PRODUCT BY KEYWORD + CATEGORY
    @Override
    public ProductResponse searchProductByKeyword(String keyword, Long categoryId,
            Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {

        Sort sort = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(pageNumber, pageSize, sort);
        Page<Product> pageProducts = productRepo.findByProductNameLike("%" + keyword + "%", pageable);

        List<Product> products = pageProducts.getContent();

        if (categoryId != null && categoryId != 0) {
            products = products.stream()
                    .filter(p -> p.getCategory() != null
                            && categoryId.equals(p.getCategory().getCategoryId()))
                    .collect(Collectors.toList());
        }

        List<ProductDTO> productDTOs = products.stream()
                .map(p -> {
                    ProductDTO dto = modelMapper.map(p, ProductDTO.class);
                    if (p.getCategory() != null) {
                        dto.setCategory(modelMapper.map(p.getCategory(), CategoryDTO.class));
                    }
                    return dto;
                })
                .collect(Collectors.toList());

        ProductResponse response = new ProductResponse();
        response.setContent(productDTOs);
        response.setPageNumber(pageProducts.getNumber());
        response.setPageSize(pageProducts.getSize());
        response.setTotalElements((long) productDTOs.size());
        response.setTotalPages((int) Math.ceil((double) productDTOs.size() / pageSize));
        response.setLastPage(pageProducts.isLast());

        return response;
    }

    // ✅ DELETE PRODUCT
    @Override
    public String deleteProduct(Long productId) {
        Product product = productRepo.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));

        List<Cart> carts = cartRepo.findCartsByProductId(productId);
        carts.forEach(cart -> cartService.deleteProductFromCart(cart.getCartId(), productId));

        productRepo.delete(product);

        return "Product with productId: " + productId + " deleted successfully!";
    }

    // ✅ GET PRODUCT IMAGE
    @Override
    public InputStream getProductImage(String fileName) throws FileNotFoundException {
        return fileService.getResource(path, fileName);
    }
    @Override
public List<ProductDTO> getTopViewedProducts() {
    List<Product> top = productRepo.findTop4ByOrderByViewsDesc();
    return top.stream()
            .map(p -> {
                ProductDTO dto = modelMapper.map(p, ProductDTO.class);
                if (p.getCategory() != null) {
                    dto.setCategory(modelMapper.map(p.getCategory(), CategoryDTO.class));
                }
                return dto;
            })
            .collect(Collectors.toList());
}

@Override
public List<ProductDTO> getNewestProducts() {
    List<Product> newest = productRepo.findTop4ByOrderByViewsAsc();
    return newest.stream()
            .map(p -> {
                ProductDTO dto = modelMapper.map(p, ProductDTO.class);
                if (p.getCategory() != null) {
                    dto.setCategory(modelMapper.map(p.getCategory(), CategoryDTO.class));
                }
                return dto;
            })
            .collect(Collectors.toList());
}

// Tăng view khi xem chi tiết
@Override
public ProductDTO increaseView(Long productId) {
    Product product = productRepo.findById(productId)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));
    product.setViews(product.getViews() + 1);
    Product saved = productRepo.save(product);
    ProductDTO dto = modelMapper.map(saved, ProductDTO.class);
    if (saved.getCategory() != null) {
        dto.setCategory(modelMapper.map(saved.getCategory(), CategoryDTO.class));
    }
    return dto;
}

}
