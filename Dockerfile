# --- Build Stage ---
FROM maven:3.8.4-openjdk-17-slim AS builder
WORKDIR /app

# 1. Copy root pom.xml and all module poms to cache dependencies
COPY pom.xml .
COPY common-lib/pom.xml common-lib/
COPY auth-pu/pom.xml auth-pu/
COPY cart-pu/pom.xml cart-pu/
COPY inventory-pu/pom.xml inventory-pu/
COPY order-pu/pom.xml order-pu/
COPY product-pu/pom.xml product-pu/

# Set Maven mirror for faster downloads in Asia
RUN mkdir -p /root/.m2 && \
    echo '<settings><mirrors><mirror><id>aliyun</id><name>aliyun</name><url>https://maven.aliyun.com/repository/public</url><mirrorOf>central</mirrorOf></mirror></mirrors></settings>' > /root/.m2/settings.xml

# 2. Download all dependencies (cached layer)
RUN mvn dependency:go-offline -B

# 3. Copy source code
COPY . .

# 4. Build all modules once
RUN mvn clean package -DskipTests


# --- Auth Service ---
FROM eclipse-temurin:17-jre-alpine AS auth-pu
WORKDIR /app
COPY --from=builder /app/auth-pu/target/*.jar app.jar
ENTRYPOINT ["java","-jar","app.jar"]

# --- Cart Service ---
FROM eclipse-temurin:17-jre-alpine AS cart-pu
WORKDIR /app
COPY --from=builder /app/cart-pu/target/*.jar app.jar
ENTRYPOINT ["java","-jar","app.jar"]

# --- Inventory Service ---
FROM eclipse-temurin:17-jre-alpine AS inventory-pu
WORKDIR /app
COPY --from=builder /app/inventory-pu/target/*.jar app.jar
ENTRYPOINT ["java","-jar","app.jar"]

# --- Order Service ---
FROM eclipse-temurin:17-jre-alpine AS order-pu
WORKDIR /app
COPY --from=builder /app/order-pu/target/*.jar app.jar
ENTRYPOINT ["java","-jar","app.jar"]

# --- Product Service ---
FROM eclipse-temurin:17-jre-alpine AS product-pu
WORKDIR /app
COPY --from=builder /app/product-pu/target/*.jar app.jar
ENTRYPOINT ["java","-jar","app.jar"]
