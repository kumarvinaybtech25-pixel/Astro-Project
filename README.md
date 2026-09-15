# AstroSeva — Sacred Vedic Portal & Marketplace

AstroSeva is a full-stack, enterprise-grade Astro-Tech web platform connecting devotees with verified Vedic Purohits, certified Astrologers, and Numerology Masters.

## 📁 Local Project Structure

```
c:\Users\vinay\OneDrive\Desktop\shiva\
├── backend/                           # NestJS REST API Server
│   ├── src/
│   │   ├── admin/                     # Master platform analytics & Pujari verification
│   │   ├── ai/                        # Shiva Numerology AI assistant
│   │   ├── auth/                      # JWT auth, Phone OTP & refresh tokens
│   │   ├── bookings/                  # Pooja checkout, server price check & double-booking prevention
│   │   ├── consultations/             # Live 1-on-1 calls with Astrologers & video rooms
│   │   ├── courses/                   # Masterclasses & lessons
│   │   ├── database/                  # TypeORM + Better-SQLite3
│   │   ├── numerology/                # Pythagorean & Chaldean engine + 12-sign Horoscope
│   │   ├── payments/                  # Payment order creation & signature verification
│   │   ├── poojas/                    # Pooja marketplace with 6 seeded rituals
│   │   ├── pujaris/                   # Pujari onboarding & dashboard metrics
│   │   ├── roles/                     # RBAC (Customer, Pujari, Consultant, Admin)
│   │   ├── users/                     # Profiles & user accounts
│   │   ├── app.controller.ts          # Root API status endpoint
│   │   └── main.ts                    # Server bootstrap on port 4000
│   ├── .env                           # Environment configuration
│   └── package.json
│
├── frontend/                          # React 19 + TypeScript + Vite + Tailwind CSS
│   ├── public/
│   │   └── festivals/                 # 2026 Festival Calendar devotional artwork images
│   │       ├── festival_calendar_2026.jpg
│   │       ├── krishna_janmashtami.jpg
│   │       ├── ganesh_chaturthi.jpg
│   │       ├── durga_puja_navratri.jpg
│   │       ├── diwali_lakshmi_puja.jpg
│   │       ├── chhath_puja_surya.jpg
│   │       └── gita_jayanti_krishna.jpg
│   ├── src/
│   │   ├── components/
│   │   │   ├── ai/AiChatDrawer.tsx    # Mobile-responsive Shiva AI floating drawer
│   │   │   ├── auth/AuthModal.tsx     # Phone OTP & Email login modal
│   │   │   ├── calendar/FestivalCalendar2026.tsx # 14 upcoming 2026 festivals
│   │   │   └── layout/Navbar.tsx & Footer.tsx
│   │   ├── context/AuthContext.tsx    # Authentication state
│   │   ├── pages/                     # All 15 UI screens + account & room
│   │   ├── services/api.ts            # Axios API client
│   │   ├── App.tsx                    # Routes
│   │   └── index.css                  # Tailwind styles
│   └── package.json
│
├── .gitignore
├── README.md
└── package.json
```

## 🚀 Running the Project Locally

### Start Backend API (Port 4000)
```powershell
cd c:\Users\vinay\OneDrive\Desktop\shiva\backend
npm run start
```
- API Root: `http://localhost:4000/api`
- Swagger API Docs: `http://localhost:4000/api/docs`

### Start Frontend UI (Port 3000)
```powershell
cd c:\Users\vinay\OneDrive\Desktop\shiva\frontend
npm run dev
```
- Web Application: `http://localhost:3000`
