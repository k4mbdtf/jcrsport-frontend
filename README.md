# JCRSport - Frontend (Evaluación Parcial 3 - DSY1104)

Aplicación web de tienda deportiva desarrollada con React 18, Vite 5, React Bootstrap y React Router, integrada mediante API REST con el backend en Spring Boot + MySQL + Spring Security + JWT.

## 1. Requisitos previos

- Node.js 18+ y npm
- Java 17, Maven y MySQL 8 (para ejecutar el backend jcrsport-backend)

## 2. Levantar el Backend (jcrsport-backend)

En PowerShell, configura las variables de entorno de MySQL y del secreto JWT (mínimo 32 caracteres) y arranca Spring Boot:

    cd jcrsport-backend
    $env:DB_URL = "jdbc:mysql://localhost:3306/jcrsport?createDatabaseIfNotExist=true&serverTimezone=America/Santiago"
    $env:DB_USER = "root"
    $env:DB_PASS = "tu_clave_mysql"
    $env:JWT_SECRET = "clave-secreta-jcrsport-duoc-2026-minimo-32-caracteres"
    mvn spring-boot:run

- API REST v1: http://localhost:8080/api/v1
- Swagger UI: http://localhost:8080/swagger-ui/index.html

## 3. Configurar y levantar el Frontend (jcrsport-frontend)

1. Instala las dependencias: npm install
2. (Opcional) Crea un archivo .env a partir de .env.example con VITE_API_URL=http://localhost:8080/api/v1
3. Inicia el servidor de desarrollo: npm run dev (disponible en http://localhost:5173)

## 4. Usuarios de prueba y roles

- ADMIN: admin@jcrsport.cl / Admin123 (acceso total, /admin y /ordenes)
- VENDEDOR: vendedor@jcrsport.cl / Vendedor123 (solo /productos y /ordenes)
- CLIENTE: cliente@jcrsport.cl / Cliente123 (tienda, carrito, checkout y /mis-compras)

## 5. Pruebas unitarias (Karma + Jasmine)

Para ejecutar las pruebas unitarias en modo headless:

    npm run test:jsdom
