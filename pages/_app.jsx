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
            <!-- Meta Pixel Code -->
                <script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', '1070884263989397'); fbq('track', 'PageView');</script><noscript> <img height="1" width="1" src="https://www.facebook.com/tr?id=1070884263989397&ev=PageView&noscript=1"/></noscript>
            <!-- End Meta Pixel Code -->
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
