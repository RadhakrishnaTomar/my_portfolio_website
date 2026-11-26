import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Radhakrishna Tomar | Ruby on Rails Developer & Software Engineer",
  description:
    "Explore the portfolio of Radhakrishna Tomar, a Ruby on Rails Developer with 3+ years of experience in backend development, REST APIs, database management, and scalable web applications.",
  keywords: [
    "Radhakrishna Tomar",
    "Ruby on Rails Developer",
    "Software Engineer",
    "Backend Developer",
    "REST APIs",
    "PostgreSQL",
    "Sidekiq",
    "Ruby",
  ],
  authors: [{ name: "Radhakrishna Tomar" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Radhakrishna Tomar | Ruby on Rails Developer & Software Engineer",
    description:
      "Explore the portfolio of Radhakrishna Tomar, a Ruby on Rails Developer with 3+ years of experience in backend development, REST APIs, database management, and scalable web applications.",
    siteName: "Radhakrishna Tomar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Radhakrishna Tomar | Ruby on Rails Developer & Software Engineer",
    description:
      "Explore the portfolio of Radhakrishna Tomar, a Ruby on Rails Developer with 3+ years of experience in backend development, REST APIs, database management, and scalable web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('rt-portfolio-theme');
    var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${jakarta.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
