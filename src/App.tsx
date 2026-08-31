/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsGrid from './components/StatsGrid';
import Footer from './components/Footer';
import WhatsAppChat from './components/WhatsAppChat';
import RegistrationModal from './components/RegistrationModal';
import ProfileModal from './components/ProfileModal';
import InfoSectionModal from './components/InfoSectionModal';

export default function App() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeInfoSection, setActiveInfoSection] = useState<'visiMisi' | 'program' | 'fasilitas' | 'kontak' | null>(null);

  const handleOpenSection = (section: 'visiMisi' | 'program' | 'fasilitas' | 'kontak' | 'tentang') => {
    if (section === 'tentang') {
      setIsProfileOpen(true);
    } else {
      setActiveInfoSection(section);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f9f8] text-[#0f2a24] flex flex-col justify-between selection:bg-emerald-200 selection:text-emerald-900">
      {/* Sticky Header Navigation */}
      <Navbar
        onOpenRegister={() => setIsRegisterOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenSection={handleOpenSection}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section matching the user's provided screen */}
        <HeroSection
          onOpenRegister={() => setIsRegisterOpen(true)}
          onOpenProfile={() => setIsProfileOpen(true)}
        />

        {/* 2x2 Stats Cards Grid */}
        <StatsGrid
          onStatClick={(statId) => {
            if (statId === 'guru' || statId === 'akreditasi') {
              setIsProfileOpen(true);
            } else if (statId === 'ekskul') {
              setActiveInfoSection('program');
            } else {
              setIsRegisterOpen(true);
            }
          }}
        />
      </main>

      {/* Footer matching dark green design from screenshot */}
      <Footer
        onOpenSection={handleOpenSection}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppChat />

      {/* Interactive Modals */}
      <RegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onOpenRegister={() => setIsRegisterOpen(true)}
      />

      <InfoSectionModal
        section={activeInfoSection}
        onClose={() => setActiveInfoSection(null)}
        onOpenRegister={() => setIsRegisterOpen(true)}
      />
    </div>
  );
}
