package com.anhtruong.example05.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.anhtruong.example05.config.AppConstants;
import com.anhtruong.example05.entity.Address;
import com.anhtruong.example05.entity.Cart;
import com.anhtruong.example05.entity.Role;
import com.anhtruong.example05.entity.User;
import com.anhtruong.example05.exceptions.APIException;
import com.anhtruong.example05.exceptions.ResourceNotFoundException;
import com.anhtruong.example05.payloads.AddressDTO;
import com.anhtruong.example05.payloads.CartDTO;
import com.anhtruong.example05.payloads.ProductDTO;
import com.anhtruong.example05.payloads.UserDTO;
import com.anhtruong.example05.payloads.UserResponse;
import com.anhtruong.example05.repository.AddressRepo;
import com.anhtruong.example05.repository.RoleRepo;
import com.anhtruong.example05.repository.UserRepo;
import com.anhtruong.example05.service.CartService;
import com.anhtruong.example05.service.UserService;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private RoleRepo roleRepo;

    @Autowired
    private AddressRepo addressRepo;

     @Autowired
     private CartService cartService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private ModelMapper modelMapper;
@Override
public UserDTO registerUser(UserDTO userDTO) {
    try {
        // 1️⃣ Map DTO sang Entity
        User user = modelMapper.map(userDTO, User.class);
        // 🔒 Mã hóa mật khẩu trước khi lưu
user.setPassword(passwordEncoder.encode(user.getPassword()));


        // 2️⃣ Gán ROLE_USER mặc định
        Role role = roleRepo.findById(AppConstants.USER_ID)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "id", AppConstants.USER_ID));
        user.getRoles().add(role);

        // 3️⃣ Xử lý địa chỉ
        AddressDTO addrDto = userDTO.getAddress();
        Address address = addressRepo.findByCountryAndStateAndCityAndPincodeAndStreetAndBuildingName(
                addrDto.getCountry(),
                addrDto.getState(),
                addrDto.getCity(),
                addrDto.getPincode(),
                addrDto.getStreet(),
                addrDto.getBuildingName()
        );

        if (address == null) {
            address = new Address(
                    addrDto.getCountry(),
                    addrDto.getState(),
                    addrDto.getCity(),
                    addrDto.getPincode(),
                    addrDto.getStreet(),
                    addrDto.getBuildingName()
            );
            address = addressRepo.save(address);
        }

        user.setAddresses(List.of(address));

        // 4️⃣ Tạo giỏ hàng trống và gắn với user
        Cart cart = new Cart();
        cart.setUser(user);
        user.setCart(cart);

        // 5️⃣ Lưu user (cascade sẽ lưu luôn cart)
        User registeredUser = userRepo.save(user);

        // 6️⃣ Map lại sang DTO trả về
        UserDTO responseDTO = modelMapper.map(registeredUser, UserDTO.class);

        responseDTO.setAddress(modelMapper.map(address, AddressDTO.class));
        responseDTO.setCart(modelMapper.map(registeredUser.getCart(), CartDTO.class));

        return responseDTO;

    } catch (DataIntegrityViolationException e) {
        throw new APIException("User already exists with email: " + userDTO.getEmail());
    }
}
   @Override
public UserDTO getUserByEmail(String email) {
    User user = userRepo.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

    UserDTO userDTO = modelMapper.map(user, UserDTO.class);

    // Địa chỉ
    if (user.getAddresses() != null && !user.getAddresses().isEmpty()) {
        Address address = user.getAddresses().get(0);
        userDTO.setAddress(modelMapper.map(address, AddressDTO.class));
    }

    // Giỏ hàng
    if (user.getCart() != null) {
        CartDTO cartDTO = modelMapper.map(user.getCart(), CartDTO.class);

        List<ProductDTO> products = user.getCart().getCartItems() != null
                ? user.getCart().getCartItems().stream()
                    .map(item -> modelMapper.map(item.getProduct(), ProductDTO.class))
                    .collect(Collectors.toList())
                : List.of();

        cartDTO.setProducts(products);
        userDTO.setCart(cartDTO);
    }

    return userDTO;
}


    @Override
    public UserResponse getAllUsers(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sort = sortOrder.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sort);

        Page<User> pageUsers = userRepo.findAll(pageDetails);

        List<User> users = pageUsers.getContent();

        if (users.size() == 0) {
            throw new APIException("No User exists !!!");
        }

        List<UserDTO> userDTOs = users.stream().map(user -> {
            UserDTO dto = modelMapper.map(user, UserDTO.class);

            if (user.getAddresses().size() != 0) {
                dto.setAddress(modelMapper.map(user.getAddresses().stream().findFirst().get(), AddressDTO.class));
            }

            // CartDTO cart = modelMapper.map(user.getCart(), CartDTO.class);

            // List<ProductDTO> products = user.getCart().getCartItems().stream()
            // .map(item -> modelMapper.map(item.getProduct(), ProductDTO.class))
            // .collect(Collectors.toList());

            // dto.setCart(cart);
            // dto.getCart().setProducts(products);

            return dto;
        }).collect(Collectors.toList());

        UserResponse userResponse = new UserResponse();

        userResponse.setContent(userDTOs);
        userResponse.setPageNumber(pageUsers.getNumber());
        userResponse.setPageSize(pageUsers.getSize());
        userResponse.setTotalElements(pageUsers.getTotalElements());
        userResponse.setTotalPages(pageUsers.getTotalPages());
        userResponse.setLastPage(pageUsers.isLast());

        return userResponse;
    }

    @Override
    public UserDTO getUserById(Long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "userId", userId));

        UserDTO userDTO = modelMapper.map(user, UserDTO.class);

        userDTO.setAddress(modelMapper.map(user.getAddresses().stream().findFirst().get(), AddressDTO.class));

        // CartDTO cart = modelMapper.map(user.getCart(), CartDTO.class);

        // List<ProductDTO> products = user.getCart().getCartItems().stream()
        // .map(item -> modelMapper.map(item.getProduct(), ProductDTO.class))
        // .collect(Collectors.toList());

        // userDTO.setCart(cart);
        // userDTO.getCart().setProducts(products);

        return userDTO;
    }

    @Override
    public UserDTO updateUser(Long userId, UserDTO userDTO) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "userId", userId));

        String encodedPass = passwordEncoder.encode(userDTO.getPassword());

        user.setFirstName(userDTO.getFirstName());
        user.setLastName(userDTO.getLastName());
        user.setMobileNumber(userDTO.getMobileNumber());
        user.setEmail(userDTO.getEmail());
        user.setPassword(encodedPass);

        if (userDTO.getAddress() != null) {
            String country = userDTO.getAddress().getCountry();
            String state = userDTO.getAddress().getState();
            String city = userDTO.getAddress().getCity();
            String pincode = userDTO.getAddress().getPincode();
            String street = userDTO.getAddress().getStreet();
            String buildingName = userDTO.getAddress().getBuildingName();

            Address address = addressRepo.findByCountryAndStateAndCityAndPincodeAndStreetAndBuildingName(country, state,
                    city, pincode, street, buildingName);

            if (address == null) {
                address = new Address(country, state, city, pincode, street, buildingName);
                address = addressRepo.save(address);
            }

            user.setAddresses(List.of(address));
        }

        User updatedUser = userRepo.save(user);

        UserDTO updatedUserDTO = modelMapper.map(updatedUser, UserDTO.class);

        updatedUserDTO.setAddress(
                modelMapper.map(updatedUser.getAddresses().stream().findFirst().get(), AddressDTO.class));

        // CartDTO cart = modelMapper.map(updatedUser.getCart(), CartDTO.class);

        // List<ProductDTO> products = updatedUser.getCart().getCartItems().stream()
        // .map(item -> modelMapper.map(item.getProduct(),
        // ProductDTO.class)).collect(Collectors.toList());

        // updatedUserDTO.setCart(cart);
        // updatedUserDTO.getCart().setProducts(products);

        return updatedUserDTO;
    }

    @Override
    public String deleteUser(Long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "userId", userId));

        // List<CartItem> cartItems = user.getCart().getCartItems();
        // Long cartId = user.getCart().getCartId();

        // cartItems.forEach(item -> {
        // Long productId = item.getProduct().getProductId();
        // cartService.deleteProductFromCart(cartId, productId);
        // });

        userRepo.delete(user);

        return "User with userId " + userId + " deleted successfully!!!";
    }
}