import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore, useUIStore } from '../../store';
import { MobileNav } from './MobileNav';
import { DesktopSidebar } from './DesktopSidebar';
import { Header } from './Header';
import { CommandPalette } from './CommandPalette';
import { Toast } from '../Common/Toast';
import { SetupBanner } from './SetupBanner';

export function AppLayout() {
  const { isAuthenticated, refreshClient } = useAuthStore();
  const { isMobile } = useUIStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Re-check the client's plan periodically so a cancellation made while the
  // tab is open flips the user to the upgrade wall without a page reload.
  useEffect(() => {
    if (!isAuthenticated) return;
    const id = setInterval(() => refreshClient(), 60000);
    return () => clearInterval(id);
  }, [isAuthenticated, refreshClient]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {isMobile ? (
        // Mobile Layout
        <div className="flex flex-col h-screen max-w-md mx-auto">
          <Header />
          <main className="flex-1 overflow-y-auto px-4 py-4 pb-24 scroll-container">
            <SetupBanner />
            <Outlet />
          </main>
          <MobileNav />
        </div>
      ) : (
        // Desktop Layout
        <div className="flex h-screen">
          <DesktopSidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-y-auto p-6 scroll-container">
              <div className="max-w-7xl mx-auto">
                <SetupBanner />
                <Outlet />
              </div>
            </main>
          </div>
          <CommandPalette />
        </div>
      )}
      <Toast />
    </div>
  );
}