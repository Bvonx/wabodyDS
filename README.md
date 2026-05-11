# Wabody Driving School Platform

A modern, high-performance web platform for Wabody Driving School, built with Next.js and integrated with Supabase for real-time lead management and content administration.

## 🚀 Features

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.
- **AI Assistant**: Interactive chat support for students.
- **Admin Dashboard**: Secure management of student leads and website content.
- **Real-time Backend**: Integrated with Supabase for persistent data storage.
- **Dynamic Content**: Update stats and taglines live from the dashboard.

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Database/Auth**: Supabase
- **Icons**: Lucide React
- **Animations**: CSS Transitions & Intersection Observer

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Bvonx/wabodyDS.git
   cd wabodyDS
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env.local` file in the root and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run locally**:
   ```bash
   npm run dev
   ```

## 🔒 Admin Access

The admin dashboard is protected by a passcode gate. 
- **Path**: `/admin`
- **Default Passcode**: `wabody-admin-2026`

## 📄 License

MIT License. Developed for Wabody Driving School.
