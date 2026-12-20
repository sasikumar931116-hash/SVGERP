import './globals.css';
import React from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { AuthProvider } from '@/context/auth-context';

export const metadata = {
  title: 'Electcare Solutions – Enterprise Industrial ERP',
  description: 'Industrial Control Panel Manufacturing ERP (Sales, Purchase, Inventory, CRM, Service, Accounts)',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen bg-slate-100 text-slate-900 antialiased font-sans">
        <AuthProvider>
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <Header />
            <main className="flex-1 p-6 overflow-y-auto">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
