import "./globals.css";

export const metadata = { title: "Thiệp mời cưới" };
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;600&family=Cormorant+Garamond:wght@400;600&family=Dancing+Script:wght@600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
