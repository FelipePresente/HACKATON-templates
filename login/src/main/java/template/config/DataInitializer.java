package template.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

import template.role.Role;
import template.role.RoleRepository;

@Configuration
public class DataInitializer implements CommandLineRunner {
    private final RoleRepository roleRepository;

    public DataInitializer(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    public void run(String...args) {
        if (roleRepository.count() == 0) {
            roleRepository.save(new Role("user"));
            roleRepository.save(new Role("admin"));
            System.out.println("Created 'user' and 'admin' roles");
        }
    }
}
