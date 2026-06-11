import './globals.css';

export const metadata = {
  title: 'Tung Tung Tung Gambling',
  description: 'Dein Online Casino in der Schweiz',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}