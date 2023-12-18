import "/styles/globals.css";
import theme from "/styles/theme";

import Script from "next/script";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Head from "next/head";

export default function App({
  Component,
  pageProps: { session, ...pageProps },
}) {
  return (
    <SessionProvider session={session}>
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-MQGGH1PFT1"
      />
      <Script id="google-analytics">
        {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MQGGH1PFT1',{page_path: window.location.pathname,});`}
      </Script>
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2474677235813996"
        crossOrigin="anonymous"
        strategy="lazyOnload"
      />
      <Head>
        <title>Fulldealsusa.com</title>
        <link rel="shortcut icon" href="/logo.png" />
        <meta property="og:title" content="Welcome to Fulldealsusa.com" />
        <meta
          property="og:description"
          content="Get the best deals at Fulldealsusa.com, DEALS, OFFERS, PROMOTIONS and MORE..."
        />
        <meta
          property="og:image"
          content="https://www.fulldealsusa.com/logo.png"
        />
      </Head>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </SessionProvider>
  );
}
