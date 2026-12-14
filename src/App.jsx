import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Standalone Detailed Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CampaignsPage from './pages/CampaignsPage';
import ReportsPage from './pages/ReportsPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';

// Auth & Donation Workflow Pages
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import OtpVerificationPage from './pages/OtpVerificationPage';
import DonationPage from './pages/DonationPage';
import PaymentSuccessPage from './pages/PaymentSuccessPage';

// Interactive Modals
import { 
  DonateModal, 
  VolunteerModal, 
  AidRequestModal, 
  VideoReportModal, 
  RulesModal 
} from './components/Modals';

export default function App() {
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [volunteerModalOpen, setVolunteerModalOpen] = useState(false);
  const [aidRequestModalOpen, setAidRequestModalOpen] = useState(false);
  const [videoReportModalOpen, setVideoReportModalOpen] = useState(false);
  const [rulesModalOpen, setRulesModalOpen] = useState(false);
  const [selectedCampaignForDonation, setSelectedCampaignForDonation] = useState(null);

  const handleOpenDonate = (campaign = null) => {
    setSelectedCampaignForDonation(campaign);
    setDonateModalOpen(true);
  };

  const handleSelectDonationFromCalculator = (data) => {
    setSelectedCampaignForDonation({
      title: data.category,
      category: data.category,
      amount: data.amount,
      frequency: data.frequency,
    });
    setDonateModalOpen(true);
  };

  const handleSelectCategory = (catId) => {
    setSelectedCampaignForDonation({
      title: catId,
      category: catId,
      amount: 50,
      frequency: 'monthly',
    });
    setDonateModalOpen(true);
  };

  const handleStartDonationWithAmount = (amount) => {
    setSelectedCampaignForDonation({
      title: 'Ümumi Fond',
      category: 'Ümumi fond',
      amount: amount,
      frequency: 'monthly',
    });
    setDonateModalOpen(true);
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#F4F8F6] dark:bg-[#071E18] text-[#0D2B24] dark:text-white transition-colors duration-300 selection:bg-[#E88560] selection:text-white">
          
          {/* Navigation Bar */}
          <Navbar 
            onOpenVolunteer={() => setVolunteerModalOpen(true)}
          />

          {/* Multi-Page Route Switcher */}
          <main className="flex-1">
            <Routes>
              <Route 
                path="/" 
                element={
                  <HomePage 
                    onOpenDonate={handleOpenDonate}
                    onWatchReport={() => setVideoReportModalOpen(true)}
                    onSelectDonationFromCalculator={handleSelectDonationFromCalculator}
                    onSelectCategory={handleSelectCategory}
                    onStartDonationWithAmount={handleStartDonationWithAmount}
                  />
                } 
              />

              <Route 
                path="/haqqimizda" 
                element={
                  <AboutPage 
                    onOpenDonate={() => handleOpenDonate()}
                    onOpenVolunteer={() => setVolunteerModalOpen(true)}
                    onOpenAidRequest={() => setAidRequestModalOpen(true)}
                  />
                } 
              />

              <Route 
                path="/kampaniyalar" 
                element={
                  <CampaignsPage 
                    onSelectCampaign={(camp) => handleOpenDonate(camp)}
                  />
                } 
              />

              <Route 
                path="/hesabatlar" 
                element={
                  <ReportsPage 
                    onWatchVideoReport={() => setVideoReportModalOpen(true)}
                  />
                } 
              />

              <Route 
                path="/komandamiz" 
                element={
                  <TeamPage 
                    onOpenVolunteer={() => setVolunteerModalOpen(true)}
                  />
                } 
              />

              <Route 
                path="/elaqe" 
                element={
                  <ContactPage />
                } 
              />

              {/* Authentication Routes */}
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/otp" element={<OtpVerificationPage />} />

              {/* Dedicated Donation Checkout & Success */}
              <Route path="/donation" element={<DonationPage />} />
              <Route path="/payment/success" element={<PaymentSuccessPage />} />

              {/* Fallback to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer 
            onOpenDonate={() => handleOpenDonate()}
            onOpenVolunteer={() => setVolunteerModalOpen(true)}
            onOpenRules={() => setRulesModalOpen(true)}
          />

          {/* Modals */}
          <DonateModal 
            isOpen={donateModalOpen}
            onClose={() => setDonateModalOpen(false)}
            initialCampaign={selectedCampaignForDonation}
          />

          <VolunteerModal 
            isOpen={volunteerModalOpen}
            onClose={() => setVolunteerModalOpen(false)}
          />

          <AidRequestModal 
            isOpen={aidRequestModalOpen}
            onClose={() => setAidRequestModalOpen(false)}
          />

          <VideoReportModal 
            isOpen={videoReportModalOpen}
            onClose={() => setVideoReportModalOpen(false)}
          />

          <RulesModal 
            isOpen={rulesModalOpen}
            onClose={() => setRulesModalOpen(false)}
          />
        </div>
      </BrowserRouter>
    </AuthProvider>
  </ThemeProvider>
  );
}
