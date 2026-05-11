import './globals.css';

export const metadata = {
  title: 'NorthStar Store | Trending Products',
  description: 'NorthStar is an automated premium marketplace for trending products.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
