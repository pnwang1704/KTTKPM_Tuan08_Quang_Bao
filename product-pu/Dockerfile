FROM maven:3.8.4-openjdk-17-slim AS build
WORKDIR /app
# Copy parent pom and common-lib first for caching
COPY pom.xml .
COPY common-lib common-lib
COPY product-pu product-pu
COPY cart-pu cart-pu
COPY order-pu order-pu
COPY inventory-pu inventory-pu
COPY auth-pu auth-pu

# Set Maven mirror for faster and more stable downloads in Asia
RUN mkdir -p /root/.m2 && \
    echo '<settings><mirrors><mirror><id>aliyun</id><name>aliyun</name><url>https://maven.aliyun.com/repository/public</url><mirrorOf>central</mirrorOf></mirror></mirrors></settings>' > /root/.m2/settings.xml

RUN mvn clean package -pl product-pu -am -DskipTests

FROM eclipse-temurin:17-jre-alpine
COPY --from=build /app/product-pu/target/*.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
