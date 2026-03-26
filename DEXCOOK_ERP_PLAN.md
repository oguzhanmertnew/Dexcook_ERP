# Dexcook ERP System - Comprehensive Project Plan

## 1. Project Overview & Architecture

### Business Context
Dexcook, a technology and manufacturing company, requires a robust, scalable Enterprise Resource Planning (ERP) system to centralize and streamline operations. The system must accommodate over 100 concurrent users with customizable, dynamic role assignments.

### Architectural Decisions
*   **Architecture Pattern:** Modular Monolith API
    *   *Why:* Balances the clear separation of concerns of microservices with the simplicity and unified deployment of a monolith. Perfect for in-house server deployments and maintaining complex relational data integrity.
*   **Backend Framework:** Node.js with NestJS
    *   *Why:* NestJS enforces a modular architecture natively, provides excellent TypeScript support, and scales well for large enterprise applications.
*   **Database:** PostgreSQL
    *   *Why:* Highly reliable, robust open-source relational database. Ideal for complex transactional data, financial records, and ensuring ACID compliance.
*   **Frontend Framework:** Flutter
    *   *Why:* A single codebase can be compiled into high-performance applications for Web, Desktop (Windows/macOS/Linux), and Mobile (iOS/Android), ensuring a consistent UI/UX across all platforms.
*   **Hosting Strategy:** On-Premise (In-House Server)
    *   *Why:* Full control over data residency and network security, crucial for manufacturing intellectual property and GDPR compliance.
*   **External Integrations:** Uyumsoft (E-Invoicing API)

---

## 2. Security & Compliance (GDPR)

Data security is paramount. The system must adhere strictly to GDPR and employ modern cybersecurity practices.

### Core Security Features
1.  **Authentication & Authorization:**
    *   **JWT (JSON Web Tokens):** For stateless, secure API communication.
    *   **Two-Factor Authentication (2FA/MFA):** Mandatory for all user accounts (TOTP via Google Authenticator/Authy, with SMS/Email fallbacks).
    *   **Dynamic Role-Based Access Control (RBAC):** Granular permissions system stored in PostgreSQL. Administrators can create, edit, and assign roles dynamically without code changes.
2.  **Data Protection (GDPR Compliance):**
    *   **Encryption at Rest & in Transit:** All connections must be over TLS/SSL (HTTPS). Sensitive database fields (e.g., PII, passwords) must be hashed (bcrypt) or encrypted (AES-256).
    *   **Right to be Forgotten / Data Portability:** Implement endpoints to export user data (JSON/CSV) and to hard-delete or anonymize PII upon request.
    *   **Explicit Consent Management:** Track and version user consent for data processing (especially for the CRM module).
3.  **Audit & Logging:**
    *   **Comprehensive Audit Trails:** Every CRUD operation (Create, Read, Update, Delete) on critical tables (Financials, Inventory, Roles) must log the `user_id`, `timestamp`, `action`, and `previous_state`.

---

## 3. Modular Monolith Design (NestJS)

The application will be divided into distinct domains (modules) within the NestJS ecosystem.

### Initial Phase 1 (MVP) Modules
1.  **Core / Shared Module:** Cross-cutting concerns like Database connection, Logging, Authentication, RBAC, and error handling.
2.  **Inventory (Envanter) Module:**
    *   Product catalog, variants, stock levels, warehouse locations, stock movements (in/out/transfer), stock taking.
3.  **CRM (Customer & Supplier Management) Module:**
    *   Companies, Contacts, lead tracking, interaction history, GDPR consent tracking.
    *   *Note:* Designed for future integration into the Dexcook website.
4.  **Sales Module:**
    *   Quotes, Sales Orders, Order fulfillment status, Invoicing triggers.
5.  **Purchasing Module:**
    *   Purchase Orders, Supplier evaluations, Receiving goods, Vendor bills.
6.  **Integration Module (Uyumsoft):**
    *   An abstraction layer (Adapter Pattern) to communicate with the Uyumsoft E-Invoicing API. This allows Dexcook to switch providers in the future without rewriting core financial logic.

### Future Phases (Roadmap)
*   **Phase 2:** Human Resources (HR), Accounting and Finance.
*   **Phase 3:** Production and Assembly, R&D, Product Development.
*   **Phase 4:** Logistics, Project Management, Marketing.

---

## 4. UI/UX Interface Strategy (Flutter)

*   **Responsive Design:** The UI must adapt seamlessly.
    *   *Desktop/Web:* Data-dense tables, split-pane views, complex dashboards, multi-window support (desktop).
    *   *Mobile/Tablet:* Touch-friendly, barcode scanning capabilities (for warehouse staff), simplified dashboards, push notifications.
*   **Navigation:** A permanent collapsible side-menu (drawer) categorizing the 13 core modules.
*   **Dashboard:** A customizable landing page showing Key Performance Indicators (KPIs) relevant to the user's role (e.g., low stock alerts for Inventory Managers, pending approvals for HR).

---

## 5. Development Milestones & Scaffolding Plan

### Step 1: Backend Scaffolding (NestJS)
1.  Initialize NestJS project using `@nestjs/cli`.
2.  Configure TypeORM with PostgreSQL.
3.  Generate the MVP modules: `inventory`, `crm`, `sales`, `purchasing`.
4.  Create the Integration abstraction for `uyumsoft`.
5.  Set up the authentication guards and RBAC foundation.

### Step 2: Frontend Scaffolding (Flutter)
1.  Initialize Flutter project.
2.  Implement a scalable folder architecture (e.g., Feature-First or Clean Architecture).
3.  Setup routing mechanism (e.g., `go_router`) for Web/Desktop deep linking.
4.  Create the foundational UI layout (Sidebar, App Bar, Dashboard placeholder).
5.  Set up State Management (e.g., Riverpod or Bloc).

### Step 3: MVP Development (Iterative)
1.  Define Database Entities for Phase 1.
2.  Implement CRUD APIs in NestJS.
3.  Develop Flutter screens connected to the APIs.
4.  Implement Uyumsoft integration.

### Step 4: Testing & Deployment
1.  Unit Tests (Jest for backend, Flutter Test for frontend).
2.  End-to-End (E2E) Testing.
3.  Deploy to the in-house staging server.
4.  User Acceptance Testing (UAT) with Dexcook staff.
5.  Production Deployment.