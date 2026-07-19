# PROMPTS.md — AI Tooling Chat History

## Session: Building the KATA Car Dealership Inventory System

### Prompt 1: Initial Request
**User:** Build a website of TDD Kata: Car Dealership Inventory System with the following requirements:
- Backend API (RESTful) with Node.js/TypeScript
- PostgreSQL database with Drizzle ORM
- JWT authentication (register, login)
- Vehicle CRUD endpoints (protected)
- Purchase and restock inventory endpoints
- Frontend SPA with React, Tailwind CSS
- User registration/login forms
- Vehicle dashboard with search/filter
- Purchase functionality with stock management
- Admin UI for CRUD and restock operations
- Responsive, visually appealing design

### AI Response Summary
The AI (Claude) analyzed the existing Next.js + PostgreSQL template and built the full application:

1. **Database Schema** (`src/db/schema.ts`) — Defined users, vehicles, and purchases tables with enums for roles and vehicle categories using Drizzle ORM pg-core.

2. **Auth System** (`src/lib/auth.ts`) — Implemented JWT token creation/verification using `jose` library (Edge-compatible), bcryptjs for password hashing.

3. **API Helper Layer** (`src/lib/api-helpers.ts`) — Created reusable `authenticate()` and `requireAdmin()` middleware functions with standard JSON response helpers.

4. **Auth API Routes:**
   - `POST /api/auth/register` — User registration with validation
   - `POST /api/auth/login` — Login with JWT token response
   - `GET /api/auth/me` — Current user info (protected)

5. **Vehicle API Routes:**
   - `GET /api/vehicles` — List all vehicles
   - `POST /api/vehicles` — Add vehicle (authenticated)
   - `GET /api/vehicles/search` — Search with query params (make, model, category, price range)
   - `GET /api/vehicles/[id]` — Single vehicle
   - `PUT /api/vehicles/[id]` — Update vehicle (authenticated)
   - `DELETE /api/vehicles/[id]` — Delete vehicle (admin only)

6. **Inventory API Routes:**
   - `POST /api/vehicles/[id]/purchase` — Purchase with stock decrease (authenticated)
   - `POST /api/vehicles/[id]/restock` — Restock with quantity increase (admin only)

7. **Seed Route** (`POST /api/seed`) — Seeds 16 diverse vehicles and demo accounts

8. **Frontend Components:**
   - `AuthProvider` — React context for authentication state
   - `Dashboard` — Main page with hero section, stats, vehicle grid
   - `Navbar` — Sticky nav with user info and auth controls
   - `VehicleCard` — Category-themed gradient cards with actions
   - `SearchFilters` — Real-time search and expandable filter panel
   - `AuthForms` — Login/register modal with demo account hints
   - `VehicleForm` — Add/edit vehicle modal
   - `RestockModal` — Restock quantity input modal
   - `ConfirmDialog` — Purchase/delete confirmation
   - `Toast` — Notification system

9. **Styling** — Custom Tailwind gradients, slide-in animations, responsive grid

### Key Decisions Made by AI
- Used `jose` instead of `jsonwebtoken` for Edge runtime compatibility with Next.js
- Category-specific gradient color schemes for vehicle cards
- Auto-seeding on first visit for demo purposes
- Debounced search (300ms) for real-time filtering
- Toast notification system for user feedback
- Confirmation dialogs for destructive actions (delete, purchase)

### Packages Installed
- `bcryptjs` + `@types/bcryptjs` — Password hashing
- `jsonwebtoken` + `@types/jsonwebtoken` — JWT types (jose used at runtime)
- `jose` — Edge-compatible JWT implementation
- `lucide-react` — Icon library
