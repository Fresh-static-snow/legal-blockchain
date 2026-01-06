import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "./components/Header";

export const metadata: Metadata = {
  title: "Legal Blockchain Commission",
  description: `We are a team of legal and technical experts specializing in blockchain and
cybersecurity. Our mission is to provide clients with legal assistance and to
coordinate technical and investigative actions aimed at tracing and, when possible,
recovering lost crypto assets. We cooperate with leading blockchain analytics
platforms and, when necessary, with law enforcement agencies`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Meta Pixel Code */}
        <Script
          id="facebook-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '2162199654307148');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2162199654307148&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
        <div className="relative z-10">
          <Header />
          {children}
        </div>
        <footer
          className="relative z-10 py-5 px-5 flex flex-col gap-5 items-center justify-center"
          style={{
            background: "linear-gradient(90deg, #FFFFFF 0%, #BDBFC3 100%)",
          }}
        >
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="/footer-logos.desktop.png"
            />
            <img
              src="/footer-logos.png"
              className="max-w-[1056px] w-full"
              alt="Footer Logos"
            />
          </picture>
          <p className="text-center text-[#5B6977] text-[16px] leading-[100%]">
            2005-2024 © Legal Blockchain Commission. All Right Reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
