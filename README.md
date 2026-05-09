# Flash Sale - Space-Based Architecture (SBA) Skeleton

This project is a high-performance Flash Sale system blueprint designed to handle extreme traffic spikes by eliminating database bottlenecks.

## 🚀 Why Space-Based Architecture?

Traditional architectures fail during Flash Sales because the central Database (SQL/NoSQL) becomes a bottleneck due to locking and I/O limits.

- **Data Grid (The Space)**: We use **Redis** as our primary shared memory. All "Processing Units" talk to Redis instead of a DB.
- **Processing Units (PU)**: Each service is stateless and lightweight. We have 4 PUs:
  - **Product PU**: Read-only product catalog from Space.
  - **Cart PU**: Manages user sessions in Space.
  - **Inventory PU**: Atomic stock management using Redis `DECRBY`.
  - **Order PU**: Orchestrates checkout without waiting for DB writes.
- **Low Latency**: Responses are in sub-milliseconds because everything is in-memory.
- **Horizontal Scaling**: You can spin up 10x Inventory PUs to handle more requests without putting pressure on a central DB.

## 🛠 Tech Stack

- **Backend**: Java Spring Boot, Spring Data Redis, Maven.
- **Frontend**: ReactJS (Vite), TailwindCSS, Axios.
- **Infrastructure**: Redis, Docker Compose.

## 🚦 How to Run

### 1. Prerequisites
- Docker & Docker Compose
- Maven (if running locally)
- Node.js (if running frontend locally)

### 2. Start all services
Run this at the root:
```bash
docker-compose up --build
```

### 3. Access the system
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Redis Insight/CLI**: `localhost:6379`
- **Product API**: `localhost:8081/api/products`
- **Inventory API**: `localhost:8084/api/stock/1`

## 👥 Team Work (Task Breakdown)

### DEV 1 (Frontend)
- Build the React UI in `./frontend`.
- Expand `App.jsx` into multiple pages (Product List, Detail, Cart).
- Implement real-time stock polling.

### DEV 2 (Backend)
- Refine the 4 PUs in `./*-pu`.
- Implement Lua Scripts for 100% atomic inventory operations.
- Add logging and error tracking.

## 📦 API Summary
- `GET :8081/api/products` - List products
- `POST :8082/api/cart/add?userId=...&productId=...` - Add to cart
- `POST :8083/api/checkout?userId=...` - Complete order
- `GET :8084/api/stock/{id}` - Check remaining items
