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
                src="https://www.googletagmanager.com/gtag/js?id=G-ZRW9HXVMMM"
            ></Script>
            <Script id="google-analytics">
                {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZRW9HXVMMM',{page_path: window.location.pathname,});`}
            </Script>
            <Script
                async
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5715039183452728"
                crossOrigin="anonymous"
                strategy="lazyOnload"
            />
            <Head>
                <title>The Coupon Hive</title>
                <link rel="shortcut icon" href="https://thecouponhive.com/isologo.png" />
                <meta
                    name="description"
                    content="Unlock unbeatable discounts, freebies, and exclusive coupons at The Coupon Hive, your smart shopping destination! 🐝🛍"
                />
                <meta
                    name="keywords"
                    content="coupon, deals, promotions, discounts"
                />
                <meta http-equiv="content-language" content="es" />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1.0"
                />
                <meta charSet="UTF-8" />
                <meta property="og:title" content="The Coupon Hive" />
                <meta
                    property="og:description"
                    content="Unlock unbeatable discounts, freebies, and exclusive coupons at The Coupon Hive, your smart shopping destination! 🐝🛍"
                />
                <meta
                    property="og:image"
                    content="https://thecouponhive.com/isologo.png"
                />
                <link rel="canonical" href="https://thecouponhive.com" />
                <link rel="icon" href="https://thecouponhive.com/isologo.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@theCouponHive" />
                <meta name="twitter:title" content="The Coupon Hive" />
                <meta
                    name="twitter:description"
                    content="Unlock unbeatable discounts, freebies, and exclusive coupons at The Coupon Hive, your smart shopping destination! 🐝🛍"
                />
                <meta
                    name="twitter:image"
                    content="https://thecouponhive.com/isologo.png"
                />
                <meta name="robots" content="index, follow" />
                <link
                    rel="sitemap"
                    type="application/xml"
                    title="Sitemap"
                    href="/sitemap.xml"
                />
                <script type="application/ld+json">
                {`
                    {
                        "@context": "http://schema.org",
                        "@type": "Organization",
                        "name": "The Coupon Hive",
                        "url": "https://thecouponhive.com",
                        "logo": "https://thecouponhive.com/isologo.png",
                        "sameAs": [
                            "https://twitter.com/theCouponHive",
                            "https://www.facebook.com/theCouponHive",
                            "https://www.instagram.com/theCouponHive",
                            "https://www.tiktok.com/@theCouponHive",
                            "https://t.me/theCouponHive",
                        ]
                    }
                `}
            </script>
            </Head>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <Component {...pageProps} />
            </ThemeProvider>
        </SessionProvider>
    );
}
