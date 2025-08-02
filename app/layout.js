import '../styles/globals.css'

export const metadata = {
  title: 'Simple Notes App',
  description: 'Built with Next.js and Node, no Tailwind',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
