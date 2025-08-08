'use client';

import { Inter } from 'next/font/google';
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from "@/components/ui/sonner";
import { usePathname } from 'next/navigation';
import DashboardLayout from './_components/DashboardLayout';

const inter = Inter({ subsets: ['latin'] });

// We no longer need metadata here as it's not a public site
// export const metadata = { ... };

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {isLoginPage ? (
            // If it's the login page, just render the content directly
            <div className="min-h-screen bg-gray-100">{children}</div>
          ) : (
            // For all other pages, wrap them in the main dashboard layout
            <DashboardLayout>{children}</DashboardLayout>
          )}
          <Toaster richColors />
        </AuthProvider>
      </body>
    </html>
  );
}