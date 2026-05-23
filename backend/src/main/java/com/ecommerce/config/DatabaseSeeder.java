package com.ecommerce.config;

import com.ecommerce.model.Product;
import com.ecommerce.model.Role;
import com.ecommerce.model.User;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        seedUsers();
        seedProducts();
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            // Seed Admin
            User admin = User.builder()
                    .email("admin@ecommerce.com")
                    .password(passwordEncoder.encode("password"))
                    .firstName("System")
                    .lastName("Admin")
                    .role(Role.ROLE_ADMIN)
                    .build();

            // Seed User
            User user = User.builder()
                    .email("user@ecommerce.com")
                    .password(passwordEncoder.encode("password"))
                    .firstName("John")
                    .lastName("Doe")
                    .role(Role.ROLE_USER)
                    .build();

            userRepository.saveAll(Arrays.asList(admin, user));
            System.out.println("DatabaseSeeder: Seeded default users (admin@ecommerce.com & user@ecommerce.com with password 'password')");
        }
    }

    private void seedProducts() {
        if (productRepository.count() == 0) {
            List<Product> products = Arrays.asList(
                Product.builder()
                    .title("Elite Wireless Headphones")
                    .description("Experience premium sound quality with active noise cancellation, 40-hour battery life, and comfortable over-ear design.")
                    .price(199.99)
                    .category("Electronics")
                    .imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60")
                    .rating(4.7)
                    .stockQuantity(15)
                    .build(),
                Product.builder()
                    .title("Pro Phone 15 Ultra")
                    .description("Equipped with a stunning 6.7-inch OLED screen, 5G capabilities, titanium frame, and a professional triple-lens camera system.")
                    .price(999.99)
                    .category("Electronics")
                    .imageUrl("https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60")
                    .rating(4.9)
                    .stockQuantity(8)
                    .build(),
                Product.builder()
                    .title("Ultrabook Pro 14\"")
                    .description("Power through workloads with the latest high-performance octa-core processor, 16GB RAM, and lightning-fast 512GB NVMe SSD.")
                    .price(1299.99)
                    .category("Electronics")
                    .imageUrl("https://images.unsplash.com/photo-1496181130204-755241524eab?w=500&auto=format&fit=crop&q=60")
                    .rating(4.8)
                    .stockQuantity(5)
                    .build(),
                Product.builder()
                    .title("Classic Leather Watch")
                    .description("Timeless luxury timepiece crafted with a genuine leather strap, water-resistant sapphire crystal glass, and Japanese quartz movement.")
                    .price(149.50)
                    .category("Accessories")
                    .imageUrl("https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60")
                    .rating(4.5)
                    .stockQuantity(20)
                    .build(),
                Product.builder()
                    .title("Aero Running Shoes")
                    .description("Designed for athletes, featuring ultra-responsive foam cushioning, breathable mesh weave upper, and a high-grip rubber sole.")
                    .price(89.99)
                    .category("Fashion")
                    .imageUrl("https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60")
                    .rating(4.6)
                    .stockQuantity(25)
                    .build(),
                Product.builder()
                    .title("Smart Fitness Tracker")
                    .description("Track your heart rate, sleep cycles, steps, and exercises in real-time with an elegant AMOLED display and 10-day battery life.")
                    .price(59.99)
                    .category("Accessories")
                    .imageUrl("https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60")
                    .rating(4.3)
                    .stockQuantity(30)
                    .build()
            );

            productRepository.saveAll(products);
            System.out.println("DatabaseSeeder: Seeded default product listings.");
        }
    }
}
