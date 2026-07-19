# 🚗 KATA — Car Dealership Inventory System

A full-stack **Car Dealership Inventory System** built with **Next.js 16**, **PostgreSQL**, **Drizzle ORM**, and **Tailwind CSS**. Features user authentication, vehicle inventory management, search/filter, purchasing, restocking, and admin controls.

![KATA](public/images/hero-bg.jpg)

---

## ✨ Features

### 🔐 Authentication
- **User Registration** — Create accounts with name, email, password, and role selection
- **User Login** — JWT-based token authentication
- **Role-Based Access** — Regular users and Admin users with different permissions
- **Persistent Sessions** — Token stored in localStorage with automatic verification

### 🚘 Vehicle Inventory
- **Browse All Vehicles** — Beautiful card-based grid layout with category-specific gradient headers
- **Search & Filter** — Real-time search by make/model, filter by category and price range
- **Vehicle Details** — Make, model, year, category, price, stock quantity, and descriptions
- **Category Badges** — Visual indicators with emoji icons for each vehicle category

### 🛒 Purchase System
- **Purchase Vehicles** — Buy vehicles with confirmation dialog, decreases stock quantity
- **Out of Stock Detection** — Purchase button disabled when quantity reaches zero
- **Stock Indicators** — Color-coded badges (green/amber/red) based on availability

### 👑 Admin Features
- **Add Vehicles** — Full form to add new vehicles to inventory
- **Edit Vehicles** — Update any vehicle's details
- **Delete Vehicles** — Remove vehicles from inventory (admin-only)
- **Restock Vehicles** — Increase stock quantity (admin-only)
- **Admin Panel** — Dedicated admin controls section in the dashboard

### 🎨 Design
- **Responsive Design** — Works beautifully on mobile, tablet, and desktop
- **Modern UI** — Gradient headers, glass morphism effects, smooth animations
- **Toast Notifications** — Success/error feedback for all operations
- **Loading States** — Skeleton loaders and spinners for async operations

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Next.js 16 (App Router), Tailwind CSS 4 |
| **Backend** | Next.js API Routes (RESTful) |
| **Database** | PostgreSQL with Drizzle ORM |
| **Auth** | JWT (jose library), bcryptjs for password hashing |
| **Icons** | Lucide React |
| **Language** | TypeScript |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database

### Installation

1. **Clone the repository:**
```bash
git clone <repo-url>
cd car-dealership
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
Create a `.env` file:
```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
JWT_SECRET=your-secret-key-here
```

4. **Push database schema:**
```bash
npx drizzle-kit push
```

5. **Start the development server:**
```bash
npm run dev
```

6. **Open the app:**
Navigate to [http://localhost:3000](http://localhost:3000)

7. **Seed data:**
The app auto-seeds on first visit with 16 vehicles and demo accounts.

### Demo Accounts
| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@cardealership.com` | `admin123` |
| User | `user@cardealership.com` | `user123` |

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login and get JWT token | No |
| GET | `/api/auth/me` | Get current user info | Yes |

### Vehicles
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/vehicles` | List all vehicles | No |
| POST | `/api/vehicles` | Add a new vehicle | Yes |
| GET | `/api/vehicles/search` | Search/filter vehicles | No |
| GET | `/api/vehicles/[id]` | Get single vehicle | No |
| PUT | `/api/vehicles/[id]` | Update a vehicle | Yes |
| DELETE | `/api/vehicles/[id]` | Delete a vehicle | Admin |

### Inventory
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/vehicles/[id]/purchase` | Purchase a vehicle | Yes |
| POST | `/api/vehicles/[id]/restock` | Restock a vehicle | Admin |

### Search Parameters
- `q` — General search (make or model)
- `make` — Filter by make
- `model` — Filter by model
- `category` — Filter by category
- `minPrice` — Minimum price
- `maxPrice` — Maximum price

---

## 🗄️ Database Schema

### Users
- `id` (UUID) — Primary key
- `name` (VARCHAR) — User's full name
- `email` (VARCHAR) — Unique email address
- `password_hash` (TEXT) — Bcrypt hashed password
- `role` (ENUM) — 'user' or 'admin'
- `created_at` / `updated_at` — Timestamps

### Vehicles
- `id` (UUID) — Primary key
- `make` (VARCHAR) — Manufacturer
- `model` (VARCHAR) — Model name
- `year` (INTEGER) — Manufacturing year
- `category` (ENUM) — Vehicle category (sedan, suv, truck, etc.)
- `price` (NUMERIC) — Vehicle price
- `quantity` (INTEGER) — Stock quantity
- `description` (TEXT) — Vehicle description
- `image_url` (TEXT) — Optional image URL
- `created_at` / `updated_at` — Timestamps

### Purchases
- `id` (UUID) — Primary key
- `user_id` (UUID) — Foreign key to users
- `vehicle_id` (UUID) — Foreign key to vehicles
- `quantity` (INTEGER) — Number purchased
- `total_price` (NUMERIC) — Total purchase amount
- `purchased_at` — Timestamp

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   ├── register/route.ts
│   │   │   └── me/route.ts
│   │   ├── vehicles/
│   │   │   ├── route.ts
│   │   │   ├── search/route.ts
│   │   │   └── [id]/
│   │   │       ├── route.ts
│   │   │       ├── purchase/route.ts
│   │   │       └── restock/route.ts
│   │   ├── seed/route.ts
│   │   └── health/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AuthForms.tsx
│   ├── AuthProvider.tsx
│   ├── ConfirmDialog.tsx
│   ├── Dashboard.tsx
│   ├── Modal.tsx
│   ├── Navbar.tsx
│   ├── RestockModal.tsx
│   ├── SearchFilters.tsx
│   ├── Toast.tsx
│   ├── VehicleCard.tsx
│   └── VehicleForm.tsx
├── db/
│   ├── index.ts
│   └── schema.ts
└── lib/
    ├── api-client.ts
    ├── api-helpers.ts
    ├── auth.ts
    └── types.ts
```

---

## 🤖 My AI Usage

### Tools Used
- **Claude (Anthropic)** — Primary AI assistant for code generation and architecture

### How I Used AI
- **Architecture Design** — Brainstormed the database schema, API endpoint structure, and component hierarchy
- **Code Generation** — Generated boilerplate for API routes, React components, and utility functions
- **Tailwind Styling** — Used AI to help design the UI with gradient-based vehicle cards and responsive layouts
- **TypeScript Types** — Generated type definitions and ensured type safety across the full stack
- **Error Handling** — AI assisted in implementing proper error handling patterns and validation
- **Auth System** — Generated JWT authentication flow with jose library for Edge compatibility

### Reflection
AI significantly accelerated the development process by handling repetitive boilerplate code and suggesting best practices. The key value was in architectural decisions — understanding which libraries to use (jose over jsonwebtoken for Edge compatibility), designing the API response format, and structuring the component hierarchy. Human judgment was critical for UX decisions, business logic validation, and ensuring the code met all specification requirements.

---

## 📜 License

This project is built as a technical assessment kata. MIT License.
