import "./globals.css";

export const metadata = {
  title: "Portfolio | Jatin Jindal | Product Designer",
  description: "Selected projects and memorable moments from Jatin Jindal's design work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
