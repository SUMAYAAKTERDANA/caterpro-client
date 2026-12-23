# CaterPro – Catering Service Management Platform (Client)

## Project Purpose
CaterPro is an online catering service management platform that connects customers with professional catering businesses. Customers can explore catering packages, request catering services, and manage bookings. Catering businesses can manage packages, menus, bookings, and payments through dedicated dashboards.

## Live URL
- **Frontend:**https://caterpro-client-maqe.vercel.app
- **Backend:**https://caterpro-server-nyqf.onrender.com

## Key Features
- 🔐 Authentication with JWT & Role-Based Access Control (Admin, Manager, Customer)
- 🍽️ Browse, search, filter, and sort catering packages
- 📅 Booking request system with event details
- 💳 Pay-after-service payment model with Stripe
- 🤖 AI Catering Assistant powered by Gemini
- 📊 Role-specific dashboards (Customer, Manager, Admin)
- 📱 Fully responsive design
- 🎨 Modern UI with Tailwind CSS + Framer Motion

## Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Axios
- React Hot Toast
- Lucide React
- Stripe.js

## npm Packages Used
- `next` – React framework
- `react` / `react-dom` – UI library
- `axios` – HTTP client
- `framer-motion` – Animations
- `lucide-react` – Icons
- `react-hot-toast` – Toast notifications
- `@stripe/stripe-js` – Stripe frontend
- `@stripe/react-stripe-js` – Stripe React components
- `tailwindcss` – CSS framework

## Environment Variables
Create `.env.local` in the root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx

<!-- deploy trigger -->