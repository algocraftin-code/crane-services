# Hydra & Farana Crane Services - React + Vite & Spring Boot (H2 Database)

No MySQL installation or separate database server is needed. The backend uses an embedded **H2 file database** (`./data/crane_services_db`) so your data persists across restarts.

## 1. Run Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```

## 2. Run Backend (Spring Boot + H2)
```bash
cd backend
mvn spring-boot:run
```

## 3. H2 Database Console
- URL: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:file:./data/crane_services_db`
- Username: `sa`
- Password: *(leave blank)*
