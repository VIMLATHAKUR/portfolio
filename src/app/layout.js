import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Vimla Thakur | Frontend React Developer",
  description:
    "Portfolio of Vimla Thakur, React frontend developer specializing in performant, scalable web experiences.",
  keywords: [
    "Vimla Thakur",
    "React",
    "Frontend Developer",
    "JavaScript",
    "TypeScript",
    "Next.js",
    "Pune",
  ],
  openGraph: {
    title: "Vimla Thakur | Frontend React Developer",
    description:
      "React frontend developer with 3+ years experience building performant web apps.",
    url: "https://vimla-portfolio.vercel.app",
    siteName: "Vimla Thakur Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
