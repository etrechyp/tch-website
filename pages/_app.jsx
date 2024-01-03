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
                src="https://www.googletagmanager.com/gtag/js?id=G-RK9NW55GYK"
            ></Script>
            <Script id="google-analytics">
                {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-RK9NW55GYK',{page_path: window.location.pathname,});`}
            </Script>

            <Script
                async
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5715039183452728"
                crossOrigin="anonymous"
            ></Script>

            <Script type="text/javascript" src="https://s.skimresources.com/js/257902X1742196.skimlinks.js"></Script>

            <Head>
                <title>The Coupon Hive</title>
                <link rel="shortcut icon" href="/isologo.png" />
                <meta property="og:title" content="Welcome" />
                <meta
                    property="og:description"
                    content="Get the best promos and deals"
                />
                <meta
                    property="og:image"
                    content="https://thecouponhive.vercel.app/isologo.png"
                />
                <meta name='impact-site-verification' value='3d545a34-c4e0-4edc-93eb-40352692fe2d'></meta>
            </Head>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <Component {...pageProps} />
            </ThemeProvider>
        </SessionProvider>
    );
}
