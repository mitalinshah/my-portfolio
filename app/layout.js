
import "./globals.css";

export const metadata = {
  title: "My Portfolio | Frontend Developer",
  description:
    "Frontend Developer specializing in React, Next.js and modern web experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
