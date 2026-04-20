<![CDATA[<div align="center">

# 🏠 AR-VPlanner — Rental Property Management System

**Kiralık mülk ve rezervasyon yönetim sistemi**

Mülk sahipleri ve yöneticileri için geliştirilmiş, modern ve görsel bir takvim timeline arayüzüne sahip full-stack kiralık mülk yönetim platformu.

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.5-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind%20CSS-4.2-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

---

</div>

## 📋 İçindekiler

- [Proje Hakkında](#-proje-hakkında)
- [Özellikler](#-özellikler)
- [Mimari](#-mimari)
- [Teknoloji Stack](#-teknoloji-stack)
- [Docker ile Kurulum](#-docker-ile-kurulum)
- [Manuel Kurulum](#-manuel-kurulum)
- [API Dokümantasyonu](#-api-dokümantasyonu)
- [Veritabanı Şeması](#-veritabanı-şeması)
- [Proje Yapısı](#-proje-yapısı)
- [Ekran Görüntüleri](#-ekran-görüntüleri)
- [Lisans](#-lisans)

---

## 🎯 Proje Hakkında

**AR-VPlanner**, kiralık mülklerin ve rezervasyonların yönetimi için geliştirilmiş kapsamlı bir web uygulamasıdır. Otel, apart ve kiralık ev sahiplerine yönelik **görsel timeline takvim** arayüzü ile rezervasyonları sürükle-bırak mantığıyla kolayca yönetmeyi sağlar.

Sistem, **Spring Boot 4** tabanlı güçlü bir backend API'si ve **React 19 + Vite** ile oluşturulmuş modern bir SPA (Single Page Application) frontend'i içerir. Veritabanı olarak **MySQL** kullanılmakta olup, MySQL veritabanı **Docker** container'ı üzerinde çalıştırılmaktadır.

### 🎯 Hedef Kitle
- Kiralık mülk sahipleri ve yöneticileri
- Apart otel işletmecileri
- Tatil evi kiralama servisleri
- Gayrimenkul yönetim şirketleri

---

## ✨ Özellikler

### 📅 Görsel Timeline Takvimi
- **İnteraktif takvim**: 45 günlük görsel timeline ile tüm mülklerin durumunu tek bakışta görün
- **Sürükle & Bırak**: Rezervasyonları sürükleyerek farklı tarihlere veya mülklere taşıyın
- **Boyutlandırma**: Rezervasyon bloklarını sağdan/soldan uzatıp kısaltarak süre ayarlayın
- **Parallelogram bloklar**: Modern ve estetik görünümlü birbirine kenetlenen rezervasyon blokları
- **Bugün göstergesi**: Bugünün tarihi kırmızı vurgulama ile belirtilir
- **Hafta sonu gösterimi**: Hafta sonları farklı renklendirme

### 🔐 Kimlik Doğrulama & Güvenlik
- **JWT tabanlı kimlik doğrulama**: Güvenli token-based authentication
- **Kayıt & Giriş**: Kullanıcı kayıt ve giriş sistemi
- **BCrypt şifreleme**: Şifreler güvenli şekilde hash'lenerek saklanır
- **Korumalı rotalar**: Giriş yapılmadan erişilemeyen sayfalar
- **Otomatik yönlendirme**: Token süresi dolduğunda otomatik login sayfasına yönlendirme

### 🏡 Mülk Yönetimi
- Mülklerin listelenmesi ve detayları
- Kapasite, adres, günlük fiyat bilgileri
- Mülk tipi bazlı ikonlar (Villa, Apartment, Beach House vb.)

### 📋 Rezervasyon Yönetimi
- Yeni rezervasyon oluşturma (modal form)
- Rezervasyon detayları görüntüleme
- Rezervasyon güncelleme ve silme
- Otomatik fiyat hesaplama (gece sayısı × günlük fiyat)
- Misafir bilgileri yönetimi
- Çakışma kontrolü (aynı mülk için örtüşen tarihler engellenir)
- Durum takibi: `UNPAID`, `PARTIAL`, `PAID`

### ⚡ Performans & UX
- **Optimistic UI updates**: Anlık arayüz güncellemeleri
- **Axios interceptors**: Otomatik token ekleme ve hata yönetimi
- **Responsive tasarım**: Masaüstü ve tablet uyumlu
- **Smooth animasyonlar**: Hover efektleri ve geçişler

---

## 🏗 Mimari

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │               React 19 + Vite 8 SPA                       │  │
│  │  ┌─────────┐  ┌──────────┐  ┌───────────┐  ┌──────────┐ │  │
│  │  │  Pages   │  │Components│  │   Hooks   │  │ Context  │ │  │
│  │  │Login     │  │Timeline  │  │useTimeline│  │AuthCtx   │ │  │
│  │  │Register  │  │Modals    │  │useDragRsz │  │          │ │  │
│  │  └─────────┘  └──────────┘  └───────────┘  └──────────┘ │  │
│  │                    │ Axios + JWT                           │  │
│  └────────────────────┼─────────────────────────────────────┘  │
│                       │                                         │
│         ┌─────────────▼──────────────┐                         │
│         │     Vite Dev Proxy         │                         │
│         │  /api/* → localhost:8080   │                         │
│         │  /auth/* → localhost:8080  │                         │
│         └─────────────┬──────────────┘                         │
└───────────────────────┼─────────────────────────────────────────┘
                        │ HTTP (REST)
┌───────────────────────┼─────────────────────────────────────────┐
│                       ▼                                         │
│              SPRING BOOT 4 BACKEND                              │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                   Security Layer                          │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐  │  │
│  │  │ SecurityConf │  │ JwtFilter    │  │ JwtUtil        │  │  │
│  │  │ CORS Config  │  │ Token Parse  │  │ Token Gen/Val  │  │  │
│  │  └──────────────┘  └──────────────┘  └────────────────┘  │  │
│  ├───────────────────────────────────────────────────────────┤  │
│  │                   Controller Layer                        │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐  │  │
│  │  │   AuthCtrl   │  │ PropertyCtrl │  │ReservationCtrl │  │  │
│  │  │ /auth/**     │  │ /api/prop.   │  │/api/reserv.    │  │  │
│  │  └──────────────┘  └──────────────┘  └────────────────┘  │  │
│  ├───────────────────────────────────────────────────────────┤  │
│  │                   Service Layer                           │  │
│  │  ┌──────────────┐  ┌──────────────────────────────────┐  │  │
│  │  │UserDetailsSvc│  │     ReservationService           │  │  │
│  │  │              │  │ • Overlap check • Auto pricing   │  │  │
│  │  └──────────────┘  └──────────────────────────────────┘  │  │
│  ├───────────────────────────────────────────────────────────┤  │
│  │                   Repository Layer (JPA)                  │  │
│  │  ┌────────┐  ┌──────────┐  ┌───────────┐  ┌──────────┐  │  │
│  │  │UserRepo│  │PropRepo  │  │ReservRepo │  │GuestRepo │  │  │
│  │  └────────┘  └──────────┘  └───────────┘  └──────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                       │ JDBC / Hibernate                        │
│         ┌─────────────▼──────────────┐                         │
│         │     MySQL 8.0 (Docker)     │                         │
│         │     Port: 3307             │                         │
│         │     DB: rental_db          │                         │
│         └────────────────────────────┘                         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🛠 Teknoloji Stack

### Backend
| Teknoloji | Versiyon | Açıklama |
|-----------|----------|----------|
| **Java** | 21 | Ana programlama dili |
| **Spring Boot** | 4.0.5 | Backend framework |
| **Spring Security** | 6.x | Kimlik doğrulama ve yetkilendirme |
| **Spring Data JPA** | — | Veritabanı ORM katmanı |
| **Hibernate** | — | JPA implementasyonu |
| **MySQL Connector/J** | — | MySQL JDBC driver |
| **jjwt** | 0.11.5 | JWT token oluşturma ve doğrulama |
| **Lombok** | — | Boilerplate kod azaltma |
| **Micrometer + Brave** | — | Distributed tracing ve monitoring |
| **Spring Actuator** | — | Sağlık kontrolü ve metrikleme |
| **Maven** | — | Build & dependency management |

### Frontend
| Teknoloji | Versiyon | Açıklama |
|-----------|----------|----------|
| **React** | 19.2 | UI framework |
| **Vite** | 8.0 | Build tool & dev server |
| **TailwindCSS** | 4.2 | Utility-first CSS framework |
| **React Router DOM** | 7.14 | Client-side routing |
| **Axios** | 1.15 | HTTP client |
| **date-fns** | 4.1 | Tarih işlemleri kütüphanesi |
| **Lucide React** | 1.8 | İkon kütüphanesi |

### Altyapı & DevOps
| Teknoloji | Açıklama |
|-----------|----------|
| **Docker** | MySQL veritabanı containerization |
| **Docker Compose** | Multi-container orchestration |
| **MySQL 8.0** | İlişkisel veritabanı (Docker container) |

---

## 🐳 Docker ile Kurulum

Bu proje, veritabanı altyapısı için **Docker** kullanmaktadır. MySQL veritabanı Docker container'ı üzerinde çalışır ve port `3307` üzerinden erişilebilir.

### Ön Gereksinimler

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) kurulu olmalıdır
- [Java 21 JDK](https://adoptium.net/) kurulu olmalıdır
- [Node.js 20+](https://nodejs.org/) kurulu olmalıdır
- [Maven](https://maven.apache.org/) (veya wrapper `./mvnw` kullanılabilir)

### 1. Projeyi Klonlayın

```bash
git clone https://github.com/masamuney122/AR-VPlanner.git
cd AR-VPlanner
```

### 2. Docker ile MySQL Veritabanını Başlatın

Projenin kök dizininde `docker-compose.yml` dosyasını oluşturun (eğer yoksa):

```yaml
# docker-compose.yml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    container_name: rental-mysql
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: Gergedan1*
      MYSQL_DATABASE: rental_db
    ports:
      - "3307:3306"
    volumes:
      - mysql_data:/var/lib/mysql
    command: --default-authentication-plugin=mysql_native_password

volumes:
  mysql_data:
    driver: local
```

MySQL container'ını başlatın:

```bash
docker-compose up -d
```

Container durumunu kontrol edin:

```bash
docker ps
```

> **Not:** MySQL container'ı host makinede `3307` portundan erişilebilir. `application.yaml` dosyasında bu port konfigüre edilmiştir.

### 3. Backend'i Başlatın

```bash
# Proje kök dizininde
./mvnw spring-boot:run
```

Backend `http://localhost:8080` adresinde çalışmaya başlayacaktır.

> Hibernate `ddl-auto: update` kullanır, bu yüzden tablolar otomatik olarak oluşturulur.

### 4. Frontend'i Başlatın

```bash
cd frontend
npm install
npm run dev
```

Frontend `http://localhost:5173` adresinde çalışmaya başlayacaktır.

> Vite dev server, `/api/*` ve `/auth/*` isteklerini otomatik olarak `localhost:8080`'e proxy'ler.

### 5. Uygulamaya Erişin

Tarayıcıda `http://localhost:5173` adresine gidin → Kayıt olun → Giriş yapın → Takvimi kullanmaya başlayın!

---

## 🔧 Manuel Kurulum

Docker kullanmadan kurulum yapmak isteyenler için:

### 1. MySQL Kurulumu

MySQL 8.0 kurun ve aşağıdaki veritabanını oluşturun:

```sql
CREATE DATABASE rental_db;
```

### 2. Uygulama Konfigürasyonu

`src/main/resources/application.yaml` dosyasını düzenleyin:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/rental_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
    username: root
    password: YOUR_PASSWORD
    driver-class-name: com.mysql.cj.jdbc.Driver

  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        format_sql: true
```

### 3. Build & Run

```bash
# Backend
./mvnw spring-boot:run

# Frontend (ayrı terminal)
cd frontend && npm install && npm run dev
```

---

## 📡 API Dokümantasyonu

### Kimlik Doğrulama (Auth) — `/auth`

| Method | Endpoint | Açıklama | Body |
|--------|----------|----------|------|
| `POST` | `/auth/login` | Kullanıcı girişi | `{ username, password }` |
| `POST` | `/auth/register` | Yeni kullanıcı kaydı | `{ name, email, username, password }` |

#### Login Yanıtı
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "username": "admin",
  "name": "Emre Tosun",
  "email": "emre@example.com",
  "role": "ROLE_USER"
}
```

### Mülkler (Properties) — `/api/properties` 🔒

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| `GET` | `/api/properties` | Tüm mülkleri listele |

#### Property Yanıtı
```json
{
  "id": 1,
  "name": "Ege Apartman No:5",
  "address": "Bornova, İzmir",
  "dailyPrice": 250.0,
  "capacity": 4,
  "description": "Deniz manzaralı daire"
}
```

### Rezervasyonlar (Reservations) — `/api/reservations` 🔒

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| `GET` | `/api/reservations` | Tüm rezervasyonları listele |
| `POST` | `/api/reservations` | Yeni rezervasyon oluştur |
| `PUT` | `/api/reservations/{id}` | Rezervasyonu güncelle |
| `DELETE` | `/api/reservations/{id}` | Rezervasyonu sil |

#### Rezervasyon Oluşturma Body
```json
{
  "checkInDate": "2026-05-01",
  "checkOutDate": "2026-05-05",
  "adults": 2,
  "children": 1,
  "dailyPrice": 250.0,
  "deposit": 500.0,
  "status": "UNPAID",
  "property": { "id": 1 },
  "guest": {
    "firstName": "Ali",
    "lastName": "Yılmaz",
    "email": "ali@example.com",
    "phoneNumber": "+90 555 123 4567"
  }
}
```

> 🔒 `Bearer Token` gerekli — Login sonrası alınan JWT token `Authorization` header'ında gönderilmelidir.

---

## 🗄 Veritabanı Şeması

```mermaid
erDiagram
    USERS {
        bigint id PK
        varchar name
        varchar email UK
        varchar username UK
        varchar password
        varchar role
    }

    PROPERTIES {
        bigint id PK
        varchar name
        varchar address
        double daily_price
        int capacity
        varchar description
    }

    GUESTS {
        bigint id PK
        varchar first_name
        varchar last_name
        varchar email
        varchar phone_number
    }

    RESERVATIONS {
        bigint id PK
        date check_in_date
        date check_out_date
        double total_price
        int adults
        int children
        double daily_price
        double deposit
        varchar status
        bigint property_id FK
        bigint guest_id FK
    }

    PROPERTIES ||--o{ RESERVATIONS : "has many"
    GUESTS ||--o{ RESERVATIONS : "has many"
```

### Tablolar

| Tablo | Açıklama |
|-------|----------|
| `users` | Sistem kullanıcıları (giriş yapan yöneticiler) |
| `properties` | Kiralık mülkler (evler, daireler, villalar) |
| `guests` | Misafir bilgileri (kiracılar) |
| `reservations` | Rezervasyon kayıtları |

### Rezervasyon Durumları

| Status | Açıklama | Renk |
|--------|----------|------|
| `UNPAID` | Ödenmemiş | 🔴 Kırmızı |
| `PARTIAL` | Kısmi ödeme yapılmış | 🟡 Sarı |
| `PAID` | Tam ödeme yapılmış | 🟢 Yeşil |

---

## 📁 Proje Yapısı

```
AR-VPlanner/
├── 📁 src/main/java/com/example/Rental/
│   ├── 📄 RentalApplication.java          # Spring Boot ana sınıfı
│   ├── 📁 config/
│   │   ├── 📄 SecurityConfig.java          # Spring Security konfigürasyonu
│   │   └── 📄 SpaWebConfig.java            # SPA yönlendirme konfigürasyonu
│   ├── 📁 controller/
│   │   ├── 📄 AuthController.java          # Kimlik doğrulama endpoint'leri
│   │   ├── 📄 PropertyController.java      # Mülk CRUD endpoint'leri
│   │   └── 📄 ReservationController.java   # Rezervasyon CRUD endpoint'leri
│   ├── 📁 dto/
│   │   ├── 📄 LoginRequest.java            # Login DTO
│   │   └── 📄 RegisterRequest.java         # Register DTO
│   ├── 📁 entity/
│   │   ├── 📄 User.java                    # Kullanıcı entity
│   │   ├── 📄 Property.java                # Mülk entity
│   │   ├── 📄 Guest.java                   # Misafir entity
│   │   ├── 📄 Reservation.java             # Rezervasyon entity
│   │   └── 📄 ReservationStatus.java       # Durum enum
│   ├── 📁 repository/
│   │   ├── 📄 UserRepository.java          # Kullanıcı JPA repository
│   │   ├── 📄 PropertyRepository.java      # Mülk JPA repository
│   │   ├── 📄 GuestRepository.java         # Misafir JPA repository
│   │   └── 📄 ReservationRepository.java   # Rezervasyon JPA repository
│   ├── 📁 security/
│   │   ├── 📄 JwtAuthenticationFilter.java # JWT filtresi
│   │   └── 📄 JwtUtil.java                 # JWT yardımcı sınıfı
│   └── 📁 service/
│       ├── 📄 CustomUserDetailsService.java # Spring Security user service
│       └── 📄 ReservationService.java       # Rezervasyon iş mantığı
├── 📁 src/main/resources/
│   ├── 📄 application.yaml                 # Uygulama konfigürasyonu
│   └── 📁 static/                          # Derlenmiş frontend (prod)
├── 📁 frontend/
│   ├── 📄 package.json                     # Node.js bağımlılıkları
│   ├── 📄 vite.config.js                   # Vite konfigürasyonu + proxy
│   └── 📁 src/
│       ├── 📄 App.jsx                      # Ana uygulama bileşeni + routing
│       ├── 📄 main.jsx                     # React entry point
│       ├── 📁 api/
│       │   └── 📄 api.js                   # Axios API katmanı + interceptors
│       ├── 📁 components/
│       │   ├── 📄 ProtectedRoute.jsx       # Auth korumalı rota bileşeni
│       │   ├── 📁 Timeline/
│       │   │   ├── 📄 Timeline.jsx         # Ana takvim timeline bileşeni
│       │   │   └── 📄 ReservationBlock.jsx # Sürüklenebilir rezervasyon bloğu
│       │   └── 📁 Modal/
│       │       ├── 📄 ReservationModal.jsx # Rezervasyon detay modal
│       │       └── 📄 NewBookingModal.jsx  # Yeni rezervasyon oluşturma modal
│       ├── 📁 context/
│       │   └── 📄 AuthContext.jsx          # Kimlik doğrulama context
│       ├── 📁 hooks/
│       │   ├── 📄 useTimelineState.js      # Timeline state yönetimi
│       │   └── 📄 useDragResize.js         # Sürükle & boyutlandır hook
│       ├── 📁 pages/
│       │   ├── 📄 Login.jsx                # Giriş sayfası
│       │   └── 📄 Register.jsx             # Kayıt sayfası
│       └── 📁 utils/
│           └── 📄 dateUtils.js             # Tarih yardımcı fonksiyonlar
├── 📄 docker-compose.yml                   # Docker yapılandırması
├── 📄 pom.xml                              # Maven konfigürasyonu
├── 📄 mvnw / mvnw.cmd                      # Maven wrapper
└── 📄 README.md                            # Bu dosya
```

---

## 🖼 Ekran Görüntüleri

> 📸 Ekran görüntüleri eklenecek

<!-- 
Aşağıdaki bölümlerin ekran görüntülerini ekleyebilirsiniz:

### Giriş Sayfası
![Login](screenshots/login.png)

### Kayıt Sayfası
![Register](screenshots/register.png)

### Timeline Takvim
![Timeline](screenshots/timeline.png)

### Yeni Rezervasyon Modal
![New Booking](screenshots/new-booking.png)

### Rezervasyon Detay Modal
![Reservation Detail](screenshots/reservation-detail.png)
-->

---

## 🐳 Docker Detayları

### Kullanılan Container'lar

| Container | Image | Port (Host:Container) | Açıklama |
|-----------|-------|----------------------|----------|
| `rental-mysql` | `mysql:8.0` | `3307:3306` | MySQL veritabanı sunucusu |

### Docker Komutları

```bash
# Container'ları başlat
docker-compose up -d

# Container durumunu kontrol et
docker ps

# Container loglarını gör
docker logs rental-mysql

# MySQL shell'e bağlan
docker exec -it rental-mysql mysql -u root -p

# Container'ları durdur
docker-compose down

# Container'ları ve verileri sil (DİKKAT: veriler silinir!)
docker-compose down -v
```

### Veritabanı Bağlantı Bilgileri

| Parametre | Değer |
|-----------|-------|
| Host | `localhost` |
| Port | `3307` |
| Database | `rental_db` |
| Username | `root` |
| Driver | `com.mysql.cj.jdbc.Driver` |

### Volume Yönetimi

MySQL verileri Docker volume (`mysql_data`) üzerinde kalıcı olarak saklanır. Bu sayede container yeniden başlatıldığında veriler korunur.

```bash
# Volume'ları listele
docker volume ls

# Volume detaylarını gör
docker volume inspect ar-vplanner_mysql_data
```

---

## 🔑 Ortam Değişkenleri

| Değişken | Varsayılan | Açıklama |
|----------|-----------|----------|
| `MYSQL_ROOT_PASSWORD` | `Gergedan1*` | MySQL root şifresi |
| `MYSQL_DATABASE` | `rental_db` | Oluşturulacak veritabanı adı |
| `spring.datasource.url` | `jdbc:mysql://localhost:3307/rental_db` | JDBC bağlantı URL'i |
| `spring.jpa.hibernate.ddl-auto` | `update` | Hibernate tablo stratejisi |

> ⚠️ **Güvenlik Notu:** Prodüksiyon ortamında `application.yaml` içindeki hassas bilgileri (şifre vb.) ortam değişkenleri ile yönetin.

---

## 🚀 Production Build

Frontend'i derleyip Spring Boot static klasörüne kopyalayarak tek JAR olarak çalıştırabilirsiniz:

```bash
# Frontend build
cd frontend
npm run build

# Build çıktısını Spring Boot static klasörüne kopyala
cp -r dist/* ../src/main/resources/static/

# Spring Boot JAR oluştur
cd ..
./mvnw clean package -DskipTests

# Çalıştır
java -jar target/Rental-0.0.1-SNAPSHOT.jar
```

Bu sayede tüm uygulama tek bir `http://localhost:8080` adresi üzerinden sunulur.

---

## 🤝 Katkıda Bulunma

1. Bu repository'yi fork edin
2. Feature branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request açın

---

## 📝 Lisans

Bu proje [MIT License](LICENSE) altında lisanslanmıştır.

---

<div align="center">

**⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!**

Geliştirici: [masamuney122](https://github.com/masamuney122)

</div>
]]>
