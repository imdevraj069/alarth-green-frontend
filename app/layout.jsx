import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from "@/components/ui/sonner"; // <-- UPDATED IMPORT

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Alarth Green Dashboard',
  description: 'Solar Request Tracker',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
          <Toaster richColors /> {/* <-- UPDATED COMPONENT */}
        </AuthProvider>
      </body>
    </html>
  );
}