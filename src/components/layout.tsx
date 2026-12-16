import { Inter } from "next/font/google";

import Navbar from "./Navbar";
import Footer from "./Footer";


const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar className={`${inter.className}`} />
      <main
        className={`${inter.className} antialiased overflow-x-hidden relative`}
      >
        {children}
      </main>
      <Footer className={`${inter.className}`} />
    </>
  );
}
