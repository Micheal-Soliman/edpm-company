import '../styles/globals.css';

export const metadata = { 
  title: 'Egyptian Developers | Real Estate Development in Egypt',
  description: 'One of the most prominent companies in the field of real estate development in the Arab Republic of Egypt. Discover our projects: Jaya East, Jaya Business Complex, and Bloom Mall.',
  keywords: 'Egyptian Developers, Real Estate Egypt, Jaya East, Jaya Business Complex, Bloom Mall, New Administrative Capital, Al-Shorouk, Sheikh Zayed',
  icons: {
    icon: '/logo.webp',
    shortcut: '/logo.webp',
    apple: '/logo.webp',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="icon" type="image/webp" href="/logo.webp" />
      </head>
      <body className="font-cairo text-left">{children}</body>
    </html>
  );
}