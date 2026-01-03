🔐 Authentication & Authorization System
Spring Boot + JWT + Swagger + React.js

A full-stack Authentication & Authorization system built using Spring Boot, Spring Security, JWT, Swagger (OpenAPI), React.js, and MySQL.

This project demonstrates modern stateless authentication, role-based authorization, secure password reset flow, and a React-based frontend integrated with a secure backend, along with interactive API documentation using Swagger.

🚀 Features
🔒 Backend (Spring Boot)

✅ User Registration & Login
  🔑 JWT-based Authentication (Stateless)
  🛡️ Spring Security Integration
  👥 Role-Based Authorization (ROLE_USER, ROLE_ADMIN)
  🔄 Forgot Password & Reset Password Flow (Token-based)
  🗄️ MySQL Database with Spring Data JPA
  🔐 Secure Password Hashing (BCrypt)
  🌐 RESTful APIs
  📘 Swagger UI for API Documentation & Testing
  ⚙️ Clean Layered Architecture

🎨 Frontend (React.js)
  ⚛️ React.js with TypeScript
  🔐 JWT-based Authentication Handling
  🧾 Login & Registration Forms
  🔁 Forgot / Reset Password UI
  👨‍💼 Admin Dashboard
  👥 Fetch, Search, Create & Delete Users
  🔔 Toast Notifications (react-toastify)
  🔍 Client-side Search & Filtering

🛠️ Tech Stack
Layer :	Technology
Backend :	Spring Boot
Security :	Spring Security + JWT
API Docs :	Swagger (Springdoc OpenAPI)
Frontend :	React.js + TypeScript
Database :	MySQL
ORM	: Spring Data JPA (Hibernate)
Build Tool	: Maven
API Testing	: Swagger UI / Postman
Token	: JSON Web Token (JJWT)

📁 Backend Project Structure
com.authsystem/
├── config/
│   ├── AppConfig.java
│   ├── MailConfig.java
│   ├── SecurityConfig.java
│   └── SwaggerConfig.java
│
├── controller/
│   ├── AuthController.java
│   ├── ForgotPasswordController.java
│   ├── FrontendController.java
│   └── UserController.java
│
├── dto/
│   ├── PasswordResetTokenEntity.java
│   └── UserEntity.java
│
├── filters/
│   └── JwtAuthenticationFilter.java
│
├── io/
│   ├── AuthRequest.java
│   ├── AuthResponse.java
│   ├── ForgotPasswordRequest.java
│   ├── ResetPasswordRequest.java
│   ├── UserRequest.java
│   └── UserResponse.java
│
├── repo/
│   ├── PasswordResetTokenRepository.java
│   └── UserRepository.java
│
├── service/
│   ├── TokenService.java
│   ├── UserService.java
│   └── impl/
│       ├── AppUserDetailsService.java
│       ├── EmailService.java
│       ├── ForgotPasswordService.java
│       ├── ResetPasswordService.java
│       ├── TokenServiceImpl.java
│       └── UserServiceImpl.java
│
├── util/
│   └── JwtUtil.java
│
└── AuthSystemApplication.java

🔐 Authentication Flow

User registers or logs in
JWT token is generated
Client (React / Postman / Swagger) stores the token

Token is sent in request headers:
Authorization: Bearer <JWT_TOKEN>

Spring Security validates the token on every request

📌 API Endpoints

🔓 Public Endpoints
Method	Endpoint	Description
POST	/api/register	Register new user
POST	/api/auth/login	Login & get JWT
POST	/api/auth/forgot-password	Request password reset
POST	/api/auth/reset-password	Reset password using token

🔒 Secured Endpoints
Method	Endpoint	Access
GET	/api/user/**	Authenticated users
GET	/api/admin/users	Admin only
DELETE	/api/admin/users/{userId}	Admin only

📘 Swagger API Documentation
Swagger UI is integrated using Springdoc OpenAPI.
🔗 Swagger URL
http://localhost:8080/swagger-ui/index.html

🧪 Testing APIs with Swagger

Open Swagger UI
Call /api/auth/login
Copy JWT token from response

Click Authorize 🔓
Enter:
Bearer <JWT_TOKEN>

Test secured APIs directly from Swagger

⚙️ Configuration
application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/auth_db
spring.datasource.username=root
spring.datasource.password=yourpassword

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

jwt.secret.key=YOUR_BASE64_SECRET_KEY


⚠️ Important:
JWT secret key must be at least 512 bits when using HS512.

🧠 Learning Outcomes
Spring Security filter chain
JWT creation & validation
Stateless authentication
Role-based authorization
Secure password reset flow
Swagger OpenAPI integration
React + Spring Boot integration
Clean backend architecture

📌 Future Enhancements
🔁 Refresh Tokens
📧 Email Verification
🔒 OAuth2 (Google Login)
🧹 Token Expiry Cleanup Job
📊 Advanced Admin Dashboard
📱 Responsive UI Improvements

🤝 Contribution
Contributions are welcome!
Feel free to fork this repository, raise issues, or submit pull requests.

📄 License
This project is licensed under the MIT License.

👨‍💻 Author
Venkata Chaithanya Reddy Vangala




Java Backend Developer | Spring Boot | JWT | Swagger | React.js | REST APIs
