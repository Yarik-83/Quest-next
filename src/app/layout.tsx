
import { Raleway } from 'next/font/google'
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from 'next';
import { siteComfig } from '@/config/siteConfig';
// import {QueryClient,QueryClientProvider} from '@tanstack/react-query'


const relaway = Raleway({
})
// const queryClient = new QueryClient()

export const metadata: Metadata = {
  title: 'Quest-Room',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    // <QueryClientProvider client={queryClient} >
    <html lang="en" className={relaway.className} >
      <body>
        <main >
          <Header list={siteComfig.navList} />
          {children}
          <Footer />
        </main>
      </body>
    </html>
    //  </QueryClientProvider> 
  );
}
