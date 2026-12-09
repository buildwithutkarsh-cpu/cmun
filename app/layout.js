import "./globals.css";

export const metadata = {
  title: "Convival MUN · 2026 · New Delhi",
  description:
    "Convival MUN 2026: a two-day in-person Model United Nations conference at Kirori Mal College, New Delhi. Eight chambers, scored on research and drafting, not accent.",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200..900&family=Syne:wght@600;700;800&family=UnifrakturCook:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
