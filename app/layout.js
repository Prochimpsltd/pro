import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://prochimps.com"),
  title: {
    default: "ProChimps Malta | Home & Kitchen Appliances, ACs, TVs, Fridges",
    template: "%s | ProChimps Malta",
  },
  description:
    "Shop home & kitchen appliances, air conditioners & fans, air fryers, washing machines, fridges & freezers and TVs in Malta. Great combo offers and fast delivery from ProChimps.",
  keywords: [
    "appliances Malta",
    "air conditioners Malta",
    "washing machines Malta",
    "fridges Malta",
    "TVs Malta",
    "air fryers Malta",
    "ProChimps",
  ],
  openGraph: {
    title: "ProChimps Malta | Home & Kitchen Appliances",
    description:
      "Home & kitchen appliances, ACs, TVs, fridges and more — with great combo offers across Malta.",
    url: "https://prochimps.com",
    siteName: "ProChimps",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
