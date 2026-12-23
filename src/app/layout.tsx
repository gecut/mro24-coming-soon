import type { Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// brand/design.md names Peyda; swap `src` here once its files are supplied.
const brandFont = localFont({
  src: "../fonts/vazirmatn-variable.woff2",
  weight: "100 900",
  variable: "--font-brand",
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "light",
  // The browser's own bars take the green of the page.
  themeColor: "#0c2a20",
  // The page may reach the edges of the screen; `page-shell` keeps clear of them.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={brandFont.variable}>
      <body>{children}</body>
    </html>
  );
}
