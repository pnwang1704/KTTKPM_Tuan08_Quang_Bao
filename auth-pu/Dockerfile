FROM maven:3.8.4-openjdk-17-slim AS build
WORKDIR /app

# Step 1: Copy root pom.xml and all module poms to cache dependencies
COPY pom.xml .
COPY common-lib/pom.xml common-lib/
COPY auth-pu/pom.xml auth-pu/
COPY cart-pu/pom.xml cart-pu/
COPY inventory-pu/pom.xml inventory-pu/
COPY order-pu/pom.xml order-pu/
COPY product-pu/pom.xml product-pu/

# Step 2: Set Maven mirror and download dependencies
RUN mkdir -p /root/.m2 && \
    echo '<settings><mirrors><mirror><id>aliyun</id><name>aliyun</name><url>https://maven.aliyun.com/repository/public</url><mirrorOf>central</mirrorOf></mirror></mirrors></settings>' > /root/.m2/settings.xml

RUN mvn dependency:go-offline -B

# Step 3: Copy source code of the needed modules
COPY common-lib common-lib
COPY auth-pu auth-pu

# Step 4: Build only the specific module
RUN mvn clean package -pl auth-pu -am -DskipTests

FROM eclipse-temurin:17-jre-alpine
COPY --from=build /app/auth-pu/target/*.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]

