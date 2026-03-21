package com.smartpropertysolution;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.smartpropertysolution.entity.User;
import com.smartpropertysolution.service.UserService;
import com.smartpropertysolution.utility.Constants.ActiveStatus;
import com.smartpropertysolution.utility.Constants.UserRole;

@SpringBootApplication
public class SmartPropertySolutionBackendApplication implements CommandLineRunner {

	private final Logger LOG = LoggerFactory.getLogger(SmartPropertySolutionBackendApplication.class);

	@Autowired
	private UserService userService;

	@Autowired
	private PasswordEncoder passwordEncoder;

	public static void main(String[] args) {
		SpringApplication.run(SmartPropertySolutionBackendApplication.class, args);
	}

	@Override
	public void run(String... args) throws Exception {

		User admin = this.userService.getUserByEmailIdAndRoleAndStatus("montuyd.admin@demo.com",
				UserRole.ROLE_ADMIN.value(), ActiveStatus.ACTIVE.value());

		if (admin == null) {

			LOG.info("Admin not found in system, so adding default admin");

			User user = new User();
			user.setEmailId("montuyd.admin@demo.com");
			user.setPassword(passwordEncoder.encode("7777777"));
			user.setRole(UserRole.ROLE_ADMIN.value());
			user.setStatus(ActiveStatus.ACTIVE.value());

			this.userService.addUser(user);

		}

	}

}
