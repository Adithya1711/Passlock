import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { VaultProvider } from '@/context/vault-context';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: 'Passlock | Secure Password Manager',
  description: 'The last password manager you\'ll ever need.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <VaultProvider>
            {children}
            <Toaster />
          </VaultProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
