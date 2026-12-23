import './globals.css';

export const metadata = {
  title: 'Next.js on Dmaap',
  description: 'A small Next.js app, rendered on the server and running on Dmaap.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
