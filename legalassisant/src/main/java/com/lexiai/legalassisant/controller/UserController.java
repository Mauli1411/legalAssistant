// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.entity.User;
// import com.lexiai.legalassisant.service.UserService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/users")
// public class UserController {

//     @Autowired
//     private UserService userService;

//     @PostMapping("/register")
//     public User registerUser(@RequestBody User user) {
//         return userService.registerUser(user);
//     }

//     @GetMapping
//     public List<User> getAllUsers() {
//         return userService.getAllUsers();
//     }
// }
package com.lexiai.legalassisant.controller;

import com.lexiai.legalassisant.entity.User;
import com.lexiai.legalassisant.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;
    public UserController(UserService s) { this.userService = s; }

    @GetMapping
    public List<User> all() {
        List<User> list = userService.findAll();
        list.forEach(u -> u.setPassword(null));
        return list;
    }
    @GetMapping("/me")
public User getCurrentUser(@RequestHeader("Authorization") String authHeader) {
    // Extract token (remove "Bearer ")
    String token = authHeader.replace("Bearer ", "");

    // Get the email (or username) from the token
    String email = userService.getEmailFromToken(token);

    // Fetch user by email
    User user = userService.findByEmail(email);

    // Hide password before returning
    if (user != null) user.setPassword(null);

    return user;
}
}

