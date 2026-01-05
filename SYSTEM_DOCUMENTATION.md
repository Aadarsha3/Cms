# MetaHorizon College Management System - System Documentation

## 1. Overview
MetaHorizon is a comprehensive, modern College Management System (CMS) designed to streamline academic and administrative workflows. It provides a specialized experience for students, faculty, and administrators, ensuring that everyone has the tools they need to succeed in a digital-first educational environment.

## 2. Technology Stack
The application is built using a modern, performant, and type-safe stack:
- **Core Framework**: [React](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/) for robust, maintainable code.
- **Build Tool**: [Vite](https://vitejs.dev/) for lightning-fast development and optimized production builds.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first styling and high-performance layouts.
- **UI Components**: Based on [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives) for accessible, premium-feel components.
- **Icons**: [Lucide React](https://lucide.dev/) for a consistent and clean visual language.
- **Routing**: [Wouter](https://github.com/molefrog/wouter) for minimalist and efficient client-side routing.
- **State Management**: React Context API for Global Auth, Theme, and Sidebar states.

## 3. System Architecture

### 3.1. Provider & Layout System
The app uses a nested provider architecture to manage global states:
- **`QueryClientProvider`**: Manages server-state and caching.
- **`ThemeProvider`**: Handles Light/Dark mode transitions.
- **`AuthProvider`**: Manages user sessions, authentication, and role-based permissions.
- **`SidebarProvider`**: Controls the responsive state of the main navigation.

The UI is unified through the **`MainLayout`**, which provides a consistent Header (with fixed/glassmorphism support) and the responsive **`AppSidebar`**.

### 3.2. Role-Based Access Control (RBAC)
MetaHorizon features a granular permission system. Access is not just based on roles, but on specific `permission_ids` (e.g., `programs_create`, `attendance_mark`).

**Core Roles:**
- **Super Admin**: Full system access, including access control and global settings.
- **Admin**: Department-level management (Programs, Courses, Users).
- **Staff / Teacher**: Operational management (Marking attendance, entering grades, syllabus uploads).
- **Student**: Personal academic tracking (Viewing routine, progress reports, fee ledgers).

---

## 4. Feature Guide

### 4.1. Dashboard
The nerve center of the application.
- **Super Admin View**: High-level stats (Total Students, Active Programs, Staff).
- **Recent Activity**: A real-time feed of system events like enrollments and grade publications.
- **Announcements**: A targeted broadcast system where admins can post news to specific roles, departments, or groups.

### 4.2. Academic Management
- **Programs**: Create and manage degree paths (e.g., Bachelor of CS).
- **Departments**: Organize the college into functional units and assign programs to them.
- **Courses**: Detailed course management including credits, syllabus documents, and teacher assignments.

### 4.3. Identity Management (Users)
A powerful directory where admins can:
- Enroll new users (Students, Staff, Admins).
- Filter by department, role, or course association.
- Manage detailed student profiles including guardian and enrollment data.

### 4.4. Classroom Operations
- **Attendance**: Dedicated interfaces for teachers to mark daily attendance and for students to track their rate.
- **Class Routine**: A visual timetable system showing weekly schedules for every student and class.
- **Results & Reports**: A workflow for teachers to enter marks and for students to download official progress reports.

### 4.5. Finance & Administration
- **Fees**: A ledger system tracking total collections, outstanding balances, and individual payment history.
- **Academic Calendar**: A centralized event management system for holidays, exams, and festivals.
- **Groups & Orgs**: Allows for fine-grained organizational units within departments.

---

## 5. UI/UX & Design Philosophy
MetaHorizon is designed with a **Premium & Professional** aesthetic:
- **Theming**: Seamless switching between a clean, tinted Light Mode and a high-contrast Dark Mode.
- **Visual Depth**: Use of glassmorphism (backdrop-blur), card elevations, and subtle background patterns.
- **Micro-interactions**: Smooth hover transitions, scale effects on buttons, and clear feedback states.
- **Responsive-First**: Optimized for everything from desktop monitors to mobile devices.

## 6. Security
- **Protected Routes**: Navigation is guarded by a `ProtectedRoute` component that validates both session status and specific permission requirements.
- **Data Privacy**: Users can only see data relevant to their role and department assignments.
- **Profile Security**: Users have dedicated workflows for changing passwords and updating profile details.
