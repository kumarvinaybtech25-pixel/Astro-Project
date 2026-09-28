import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AiChatDrawer } from './components/ai/AiChatDrawer';

// Pages
import { HomePage } from './pages/HomePage';
import { PoojasPage } from './pages/PoojasPage';
import { PoojaBookingPage } from './pages/PoojaBookingPage';
import { ConsultationsPage } from './pages/ConsultationsPage';
import { ExpertProfilePage } from './pages/ExpertProfilePage';
import { ConsultationRoomPage } from './pages/ConsultationRoomPage';
import { CoursesPage } from './pages/CoursesPage';
import { DailyHoroscopePage } from './pages/DailyHoroscopePage';
import { ForPujarisPage } from './pages/ForPujarisPage';
import { PujariDashboardPage } from './pages/PujariDashboardPage';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage';
import { BlogPage } from './pages/BlogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#F5F0E6] text-[#1D1823] flex flex-col font-sans selection:bg-[#F3D5C7] selection:text-[#9A3A17]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/pooja-services" element={<PoojasPage />} />
              <Route path="/pooja/:id/book" element={<PoojaBookingPage />} />
              <Route path="/consultations" element={<ConsultationsPage />} />
              <Route path="/experts/:id" element={<ExpertProfilePage />} />
              <Route path="/consultations/room/:id" element={<ConsultationRoomPage />} />
              <Route path="/learn" element={<CoursesPage />} />
              <Route path="/horoscope" element={<DailyHoroscopePage />} />
              <Route path="/for-pujaris" element={<ForPujarisPage />} />
              <Route path="/pujari/dashboard" element={<PujariDashboardPage />} />
              <Route path="/account" element={<CustomerDashboardPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
            </Routes>
          </main>
          <Footer />
          <AiChatDrawer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
