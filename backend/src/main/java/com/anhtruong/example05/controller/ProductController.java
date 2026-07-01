package com.anhtruong.example05.controller;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.anhtruong.example05.config.AppConstants;
import com.anhtruong.example05.entity.Product;
import com.anhtruong.example05.payloads.ProductDTO;
import com.anhtruong.example05.payloads.ProductResponse;
import com.anhtruong.example05.service.ProductService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
@SecurityRequirement(name = "E-Commerce Application")
// @CrossOrigin(origins = "*")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

	@Autowired
	private ProductService productService;

	@PostMapping("/admin/categories/{categoryId}/products")
	public ResponseEntity<ProductDTO> addProduct(@Valid @RequestBody Product product,
			@PathVariable Long categoryId) {
		ProductDTO savedProduct = productService.addProduct(categoryId, product);
		return new ResponseEntity<ProductDTO>(savedProduct, HttpStatus.CREATED);
	}

	@GetMapping("/public/products/{productId}")
	public ResponseEntity<ProductDTO> getOneCategory(@PathVariable Long productId) {
		ProductDTO ProductDTO = productService.getProductById(productId);
		return new ResponseEntity<>(ProductDTO, HttpStatus.OK);
	}

	@GetMapping("/public/products")
	public ResponseEntity<ProductResponse> getAllProducts(
			@RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBER, required = false) Integer pageNumber,
			@RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
			@RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_PRODUCTS_BY, required = false) String sortBy,
			@RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_DIR, required = false) String sortOrder) {

		ProductResponse productResponse = productService.getAllProducts(
				pageNumber == 0 ? pageNumber : pageNumber - 1,
				pageSize,
				"id".equals(sortBy) ? "productId" : sortBy,
				sortOrder);

		return new ResponseEntity<ProductResponse>(productResponse, HttpStatus.OK);
	}

	@GetMapping("/public/categories/{categoryId}/products")
	public ResponseEntity<ProductResponse> getProductsByCategory(
			@PathVariable Long categoryId,
			@RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBER, required = false) Integer pageNumber,
			@RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
			@RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_PRODUCTS_BY, required = false) String sortBy,
			@RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_DIR, required = false) String sortOrder) {

		ProductResponse productResponse = productService.searchByCategory(
				categoryId,
				pageNumber == 0 ? pageNumber : pageNumber - 1,
				pageSize,
				"id".equals(sortBy) ? "productId" : sortBy,
				sortOrder
		);

		return new ResponseEntity<ProductResponse>(productResponse, HttpStatus.OK);
	}

	@GetMapping("/public/products/keyword/{keyword}")
	public ResponseEntity<ProductResponse> getProductsByKeyword(@PathVariable String keyword,
			@RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBER, required = false) Integer pageNumber,
			@RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
			@RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_PRODUCTS_BY, required = false) String sortBy,
			@RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_DIR, required = false) String sortOrder,
			@RequestParam(name = "categoryId", defaultValue = "0", required = false) Long categoryId) {
		
		ProductResponse productResponse = productService.searchProductByKeyword(
				keyword,
				categoryId,
				pageNumber == 0 ? pageNumber : pageNumber - 1,
				pageSize,
				"id".equals(sortBy) ? "productId" : sortBy,
				sortOrder
		);
		return new ResponseEntity<ProductResponse>(productResponse, HttpStatus.OK);
	}

	@GetMapping("/public/products/image/{fileName}")
	public ResponseEntity<InputStreamResource> getImage(@PathVariable String fileName) throws FileNotFoundException {
		InputStream inputStream = productService.getProductImage(fileName);
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.IMAGE_PNG); // NOTE: MediaType.IMAGE_PNG is assumed from the image content but this should be dynamically set based on the file type
		
		// The following lines from the first snippet are likely part of a method that serves a file as an attachment/download
		// but they are present *after* the @GetMapping annotation and method signature in the second snippet.
		// For the sake of completing the method, I will place the relevant lines for serving the image file here.
		
		headers.setContentDispositionFormData("inline", fileName);
		
		return new ResponseEntity<>(new InputStreamResource(inputStream), headers, HttpStatus.OK);
	}
	
	@PutMapping("/admin/products/{productId}")
	public ResponseEntity<ProductDTO> updateProduct(@RequestBody Product product,
			@PathVariable Long productId) {
		ProductDTO updatedProduct = productService.updateProduct(productId, product);
		return new ResponseEntity<ProductDTO>(updatedProduct, HttpStatus.OK);
	}

	@PutMapping("/admin/products/{productId}/image")
	public ResponseEntity<ProductDTO> updateProductImage(@PathVariable Long productId, 
			@RequestParam("image") MultipartFile image) throws IOException {
		ProductDTO updatedProduct = productService.updateProductImage(productId, image);
		return new ResponseEntity<ProductDTO>(updatedProduct, HttpStatus.OK);
	}

	@DeleteMapping("/admin/products/{productId}")
	public ResponseEntity<String> deleteProductByCategory(@PathVariable Long productId) {
		String status = productService.deleteProduct(productId);
		return new ResponseEntity<String>(status, HttpStatus.OK);
	}
@GetMapping("/public/products/top")
public ResponseEntity<List<ProductDTO>> getTopProducts() {
    List<ProductDTO> top = productService.getTopViewedProducts();
    return new ResponseEntity<>(top, HttpStatus.OK);
}

@GetMapping("/public/products/new")
public ResponseEntity<List<ProductDTO>> getNewProducts() {
    List<ProductDTO> newest = productService.getNewestProducts();
    return new ResponseEntity<>(newest, HttpStatus.OK);
}
@GetMapping("/public/products/{productId}/view")
public ResponseEntity<ProductDTO> viewProduct(@PathVariable Long productId) {
    ProductDTO dto = productService.increaseView(productId);
    return new ResponseEntity<>(dto, HttpStatus.OK);
}

}