package com.anhtruong.example05.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import jakarta.transaction.Transactional;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.anhtruong.example05.entity.Cart;
import com.anhtruong.example05.entity.CartItem;
import com.anhtruong.example05.entity.Product;
import com.anhtruong.example05.exceptions.APIException;
import com.anhtruong.example05.exceptions.ResourceNotFoundException;
import com.anhtruong.example05.payloads.CartDTO;
import com.anhtruong.example05.payloads.ProductDTO;
import com.anhtruong.example05.repository.CartItemRepo;
import com.anhtruong.example05.repository.CartRepo;
import com.anhtruong.example05.repository.ProductRepo;
import com.anhtruong.example05.service.CartService;

@Transactional
@Service
public class CartServiceImpl implements CartService {

	@Autowired
	private CartRepo cartRepo;

	@Autowired
	private ProductRepo productRepo;

	@Autowired
	private CartItemRepo cartItemRepo;

	@Autowired
	private ModelMapper modelMapper;

	// Phương thức ánh xạ Cart sang CartDTO
	private CartDTO mapToCartDTO(Cart cart) {
		CartDTO cartDTO = modelMapper.map(cart, CartDTO.class);
		List<ProductDTO> products = cart.getCartItems().stream()
				.map(p -> modelMapper.map(p.getProduct(), ProductDTO.class))
				.collect(Collectors.toList());
		cartDTO.setProducts(products);
		return cartDTO;
	}

	@Override
public CartDTO addProductToCart(Long cartId, Long productId, Integer quantity) {
    Cart cart = cartRepo.findById(cartId)
            .orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));

    Product product = productRepo.findById(productId)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));

    // Kiểm tra sản phẩm có trong giỏ chưa
    CartItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, productId);

    // Nếu có rồi thì chỉ cập nhật số lượng
    if (cartItem != null) {
        int newQuantity = cartItem.getQuantity() + quantity;

        if (product.getQuantity() < quantity) {
            throw new APIException("Not enough stock for " + product.getProductName());
        }

        // Cập nhật tổng giá (trừ giá cũ rồi cộng lại)
        cart.setTotalPrice(cart.getTotalPrice() 
            - (cartItem.getProductPrice() * cartItem.getQuantity()) 
            + (product.getSpecialPrice() * newQuantity));

        // Cập nhật số lượng trong cart item
        cartItem.setQuantity(newQuantity);
        cartItem.setProductPrice(product.getSpecialPrice());
        cartItemRepo.save(cartItem);

        // Cập nhật lại kho
        product.setQuantity(product.getQuantity() - quantity);

        return mapToCartDTO(cart);
    }

    // Nếu chưa có trong giỏ hàng → tạo mới
    if (product.getQuantity() == 0) {
        throw new APIException(product.getProductName() + " is not available");
    }

    if (product.getQuantity() < quantity) {
        throw new APIException("Please, make an order of the " + product.getProductName()
                + " less than or equal to the quantity " + product.getQuantity() + ".");
    }

    CartItem newCartItem = new CartItem();
    newCartItem.setProduct(product);
    newCartItem.setCart(cart);
    newCartItem.setQuantity(quantity);
    newCartItem.setDiscount(product.getDiscount());
    newCartItem.setProductPrice(product.getSpecialPrice());
    cartItemRepo.save(newCartItem);

    // Cập nhật lại kho
    product.setQuantity(product.getQuantity() - quantity);

    // Cập nhật tổng giá của giỏ hàng
    cart.setTotalPrice(cart.getTotalPrice() + (product.getSpecialPrice() * quantity));

    return mapToCartDTO(cart);
}


	@Override
	public List<CartDTO> getAllCarts() {
		List<Cart> carts = cartRepo.findAll();

		if (carts.size() == 0) {
			throw new APIException("No cart exists");
		}

		// Ánh xạ danh sách Cart sang List<CartDTO>
		List<CartDTO> cartDTOs = carts.stream().map(cart -> mapToCartDTO(cart)).collect(Collectors.toList());
		return cartDTOs;
	}

	@Override
	public CartDTO getCart(String emailId, Long cartId) {
		Cart cart = cartRepo.findByEmailAndCartId(emailId, cartId);

		if (cart == null) {
			throw new ResourceNotFoundException("Cart", "cartId", cartId);
		}

		// Ánh xạ và trả về CartDTO
		return mapToCartDTO(cart);
	}

	@Override
	public CartDTO updateProductQuantityInCart(Long cartId, Long productId, Integer quantity) {
		Cart cart = cartRepo.findById(cartId)
				.orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));

		Product product = productRepo.findById(productId)
				.orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));

		// Tìm CartItem
		CartItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, productId);

		if (cartItem == null) {
			throw new APIException("Product " + product.getProductName() + " not available in the cart!!!");
		}

		// Kiểm tra số lượng sản phẩm trong kho có đủ cho việc tăng/giảm số lượng không
		if (product.getQuantity() == 0) {
			throw new APIException(product.getProductName() + " is not available");
		}

		if (product.getQuantity() < quantity) {
			throw new APIException("Please, make an order of the " + product.getProductName()
					+ " less than or equal to the quantity " + product.getQuantity() + ".");
		}

		// 1. Cập nhật lại tổng giá giỏ hàng (loại bỏ giá cũ của CartItem)
		double cartPrice = cart.getTotalPrice() - (cartItem.getProductPrice() * cartItem.getQuantity());

		// 2. Cập nhật số lượng sản phẩm trong kho (trả lại số lượng cũ, trừ đi số lượng mới)
		// Số lượng mới trong kho = (Số lượng cũ trong kho + Số lượng cũ trong CartItem) - Số lượng mới yêu cầu
		product.setQuantity(product.getQuantity() + cartItem.getQuantity() - quantity);
		
		// 3. Cập nhật thông tin CartItem
		cartItem.setProductPrice(product.getSpecialPrice());
		cartItem.setQuantity(quantity);
		cartItem.setDiscount(product.getDiscount());

		cartItem = cartItemRepo.save(cartItem);

		// 4. Cập nhật lại tổng giá giỏ hàng (cộng giá mới của CartItem)
		cart.setTotalPrice(cartPrice + (cartItem.getProductPrice() * quantity));
		
		// Ánh xạ và trả về CartDTO
		return mapToCartDTO(cart);
	}

	@Override
	public void updateProductInCarts(Long cartId, Long productId) {
		Cart cart = cartRepo.findById(cartId)
				.orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));

		Product product = productRepo.findById(productId)
				.orElseThrow(() -> new ResourceNotFoundException("Product", "productId", productId));
		
		// Tìm CartItem
		CartItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, productId);

		if (cartItem == null) {
			// Không tìm thấy CartItem, không cần làm gì
			return;
		}
		
		// 1. Cập nhật lại tổng giá giỏ hàng (loại bỏ giá cũ của CartItem)
		double cartPrice = cart.getTotalPrice() - (cartItem.getProductPrice() * cartItem.getQuantity());

		// 2. Cập nhật thông tin CartItem
		cartItem.setProductPrice(product.getSpecialPrice());
		cartItem.setDiscount(product.getDiscount());
		
		cartItem = cartItemRepo.save(cartItem);

		// 3. Cập nhật lại tổng giá giỏ hàng (cộng giá mới của CartItem)
		cart.setTotalPrice(cartPrice + (cartItem.getProductPrice() * cartItem.getQuantity()));
		
		cartRepo.save(cart);
	}
	
	@Override
	public String deleteProductFromCart(Long cartId, Long productId) {
		Cart cart = cartRepo.findById(cartId)
				.orElseThrow(() -> new ResourceNotFoundException("Cart", "cartId", cartId));

		// Tìm CartItem
		CartItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, productId);

		if (cartItem == null) {
			throw new ResourceNotFoundException("Product", "productId", productId);
		}

		// 1. Cập nhật lại tổng giá giỏ hàng (trừ giá của CartItem bị xóa)
		cart.setTotalPrice(cart.getTotalPrice() - (cartItem.getProductPrice() * cartItem.getQuantity()));

		// 2. Cập nhật số lượng sản phẩm trong kho (trả lại số lượng đã mua)
		Product product = cartItem.getProduct();
		product.setQuantity(product.getQuantity() + cartItem.getQuantity());

		// 3. Xóa CartItem
		cartItemRepo.deleteCartItemByProductIdAndCartId(cartId, productId);

		return "Product " + cartItem.getProduct().getProductName() + " removed from the cart !!!";
	}
}