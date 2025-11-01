import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins" 
});

export const metadata = {
  title: "Shreeja Digital Technology - Transforming Offline Businesses Into Online Success",
  description: "Professional web design and development services. We build custom websites and web applications that transform your offline business into online success.",
  keywords: "web design, web development, web applications, digital transformation, e-commerce, business websites",
  openGraph: {
    title: "Shreeja Digital Technology - Web Design & Development",
    description: "Transforming offline businesses into online success with custom digital solutions.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
