<div align="center">

# 🏥 Zealthy - Mini EMR & Patient Portal

**A comprehensive healthcare management system with admin EMR interface and patient portal**

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.12+-3776AB?style=flat-square&logo=python)](https://www.python.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [Tech Stack](#-tech-stack)

</div>

---

## 📋 Overview

Zealthy is a full-stack healthcare management application featuring:
- **Mini EMR** - Administrative interface for managing patient records, appointments, and prescriptions
- **Patient Portal** - Secure patient access to view appointments and medications

### ✨ Key Highlights

- 🔐 **Patient Authentication** - Secure login system for patient portal access
- 📅 **Appointment Management** - Full CRUD operations with recurring appointment support
- 💊 **Prescription Management** - Track medications, dosages, and refill schedules
- 📊 **Dashboard Views** - 7-day upcoming view with drill-down to 3-month schedules
- 🎨 **Modern UI** - Clean, responsive design with Tailwind CSS and shadcn/ui
- 🚀 **Fast API** - Auto-generated OpenAPI documentation with Swagger UI

---

## 🎯 Features

### Section 1: Mini EMR (Admin Interface)

Located at `/admin` - **No authentication required**

#### Patient Management
- ✅ View all patients in a comprehensive table
- ✅ Create new patient records with password setup
- ✅ Edit existing patient information
- ✅ Detailed patient view with complete medical history

#### Appointment Management (CRUD)
- ✅ Schedule appointments with provider details
- ✅ Set recurring schedules (weekly/monthly)
- ✅ Define end dates for recurring appointments
- ✅ Edit and delete appointments

#### Prescription Management (CRUD)
- ✅ Prescribe medications from curated list
- ✅ Set dosage and quantity
- ✅ Configure refill schedules
- ✅ Edit and delete prescriptions

### Section 2: Patient Portal

Located at `/` (root path) - **Authentication required**

#### Login & Security
- ✅ Email and password authentication
- ✅ Secure session management
- ✅ Sample credentials provided for testing

#### Patient Dashboard
- ✅ Personalized patient information display
- ✅ Upcoming appointments (next 7 days)
- ✅ Medication refills due (next 7 days)
- ✅ Quick navigation to detailed views

#### Detailed Views
- ✅ **Appointments** - Full schedule for next 3 months
- ✅ **Medications** - Complete prescription list with refill dates

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **pnpm**
- **Python** 3.12+

### Installation

#### 1️⃣ Clone and Navigate
```bash
cd Zealthy
```

#### 2️⃣ Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Seed database with sample data
python seed_database.py

# Start server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Backend Running at:** http://localhost:8000
**API Docs:** http://localhost:8000/docs

#### 3️⃣ Frontend Setup
Open a new terminal:
```bash
cd frontend

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

**Frontend Running at:** http://localhost:3000

---

## 🎮 Usage

### Admin EMR Access
Navigate to: **http://localhost:3000/admin**

- View and manage all patients
- Create, edit, delete appointments and prescriptions
- No login required for admin access

### Patient Portal Access
Navigate to: **http://localhost:3000**

**Test Credentials:**

| Patient | Email | Password |
|---------|-------|----------|
| Mark Johnson | mark@some-email-provider.net | Password123! |
| Lisa Smith | lisa@some-email-provider.net | Password123! |

---

## 🏗️ Tech Stack

### Frontend
| Technology | Description |
|------------|-------------|
| **Next.js 15** | React framework with App Router |
| **React 19** | Latest React with improved performance |
| **TypeScript** | Type-safe JavaScript |
| **Tailwind CSS 3** | Utility-first CSS framework |
| **shadcn/ui** | Re-usable component library |
| **pnpm** | Fast, disk space efficient package manager |

### Backend
| Technology | Description |
|------------|-------------|
| **FastAPI** | Modern, fast Python web framework |
| **SQLAlchemy** | Python SQL toolkit and ORM |
| **SQLite** | Lightweight database engine |
| **Pydantic** | Data validation using Python type hints |
| **Uvicorn** | Lightning-fast ASGI server |

---

## 📁 Project Structure

```
Zealthy/
├── 📂 frontend/              # Next.js Application
│   ├── 📂 app/
│   │   ├── 📂 admin/         # EMR Admin Interface
│   │   │   ├── page.tsx      # Patient list
│   │   │   ├── 📂 patients/  # Patient CRUD
│   │   │   ├── 📂 appointments/  # Appointment CRUD
│   │   │   └── 📂 prescriptions/ # Prescription CRUD
│   │   ├── 📂 portal/        # Patient Portal
│   │   │   ├── page.tsx      # Dashboard (7-day view)
│   │   │   ├── 📂 appointments/  # Appointments (3-month)
│   │   │   └── 📂 medications/   # Medications (3-month)
│   │   ├── page.tsx          # Login Page
│   │   └── layout.tsx
│   ├── 📂 lib/
│   │   ├── api.ts            # API client functions
│   │   └── utils.ts          # Utility functions
│   ├── 📂 types/
│   │   └── index.ts          # TypeScript types
│   └── package.json
│
├── 📂 backend/               # FastAPI Application
│   ├── 📂 app/
│   │   ├── 📂 api/
│   │   │   ├── 📂 endpoints/
│   │   │   │   ├── auth.py           # Authentication
│   │   │   │   ├── patients.py       # Patient CRUD
│   │   │   │   ├── appointments.py   # Appointment CRUD
│   │   │   │   ├── prescriptions.py  # Prescription CRUD
│   │   │   │   └── medications.py    # Medication lists
│   │   │   └── routes.py     # API router
│   │   ├── 📂 core/
│   │   │   └── config.py     # App configuration
│   │   ├── database.py       # Database connection
│   │   ├── models.py         # SQLAlchemy models
│   │   └── schemas.py        # Pydantic schemas
│   ├── main.py               # FastAPI app entry
│   ├── seed_database.py      # Database seeding script
│   ├── data.json             # Sample data
│   ├── requirements.txt      # Python dependencies
│   └── zealthy.db            # SQLite database
│
├── 📂 docs/                  # Documentation
└── README.md                 # This file
```

---

## 🗄️ Database Schema

### Patients Table
| Column | Type | Description |
|--------|------|-------------|
| id | Integer | Primary key |
| name | String | Patient full name |
| email | String | Unique email address |
| password | String | Plain text (demo only) |

### Appointments Table
| Column | Type | Description |
|--------|------|-------------|
| id | Integer | Primary key |
| patient_id | Integer | Foreign key to patients |
| provider | String | Provider name |
| datetime | DateTime | Appointment date and time |
| repeat | String | Repeat schedule (weekly/monthly) |
| end_date | Date | End date for recurring |

### Prescriptions Table
| Column | Type | Description |
|--------|------|-------------|
| id | Integer | Primary key |
| patient_id | Integer | Foreign key to patients |
| medication | String | Medication name |
| dosage | String | Dosage amount |
| quantity | Integer | Quantity prescribed |
| refill_on | Date | Next refill date |
| refill_schedule | String | Refill frequency |

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/login         # Patient login
```

### Patients (CRU - No Delete)
```
GET    /api/patients           # List all patients
GET    /api/patients/{id}      # Get patient details
POST   /api/patients           # Create new patient
PUT    /api/patients/{id}      # Update patient
```

### Appointments (CRUD)
```
GET    /api/appointments       # List appointments
GET    /api/appointments/{id}  # Get appointment
POST   /api/appointments       # Create appointment
PUT    /api/appointments/{id}  # Update appointment
DELETE /api/appointments/{id}  # Delete appointment
```

### Prescriptions (CRUD)
```
GET    /api/prescriptions       # List prescriptions
GET    /api/prescriptions/{id}  # Get prescription
POST   /api/prescriptions       # Create prescription
PUT    /api/prescriptions/{id}  # Update prescription
DELETE /api/prescriptions/{id}  # Delete prescription
```

### Medications
```
GET    /api/medications        # Get medication list
GET    /api/dosages            # Get dosage options
```

**Interactive API Documentation:** http://localhost:8000/docs

---

## 🛠️ Development

### Adding shadcn/ui Components

```bash
cd frontend
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add card
pnpm dlx shadcn@latest add dialog
```

### Database Reset

```bash
cd backend
rm zealthy.db
python seed_database.py
```

### Production Build

**Frontend:**
```bash
cd frontend
pnpm build
pnpm start
```

**Backend:**
```bash
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

---

## 📊 Sample Data

The application comes pre-seeded with:
- ✅ 2 patients (Mark Johnson, Lisa Smith)
- ✅ 4 appointments with different providers
- ✅ 4 prescriptions with various medications
- ✅ 7 available medications
- ✅ 11 dosage options


### Environment Variables

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

**Backend (.env):**
```env
PROJECT_NAME="Zealthy API"
VERSION="1.0.0"
ALLOWED_ORIGINS=["https://your-frontend-url.com"]
```

---

<div align="center">

**Built with ❤️ for healthcare management**

</div>
