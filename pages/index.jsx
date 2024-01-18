"use client";

import { useState, useEffect } from "react";
import { NextSeo } from "next-seo";
import { Grid, useMediaQuery, Box } from "@mui/material";
import AsideSection from "../layout/shared/aside";
import SocialMedia from "../layout/shared/socialMedia";
import Layout from "../layout/Layout";
import Content from "../layout/shared/content";
import WhiteSpace from "../layout/shared/whiteSpace";

export default function IndexPage({ amazon, kohls, macys, walmart, woot }) {
    const isMobile = useMediaQuery("(max-width: 900px)");
    const Reduce_85 = useMediaQuery(
        "(min-width: 1300px) and (max-width: 1499px)"
    );
    const Reduce_80 = useMediaQuery(
        "(min-width: 1500px) and (max-width: 1699px)"
    );
    const Reduce_75 = useMediaQuery(
        "(min-width: 1700px) and (max-width: 1899px)"
    );
    const Reduce_70 = useMediaQuery("(min-width: 1900px)");

    const [lastUpdates, setLastUpdates] = useState([]);
    const [loadLastUpdates, setLoadLastUpdates] = useState(true);

    useEffect(() => {
        // last updates
        if (lastUpdates.length === 0) {
            fetch(`/api/product?pageNumber=1&pageSize=8&active=true`)
                .then((res) => res.json())
                .then((res) => {
                    if (res.data) {
                        setLastUpdates(res.data);
                        setLoadLastUpdates(false);
                    }
                });
        }
    }, [lastUpdates.length]);

    return (
        <Layout>
            <NextSeo
                title="The Coupon Hive"
                description="Unlock unbeatable discounts, freebies, and exclusive coupons at The Coupon Hive, your smart shopping destination! 🐝🛍"
                openGraph={{
                    siteName: "The Coupon Hive",
                    type: "website",
                    url: "https://thecouponhive.com/",
                    title: "The Coupon Hive | Home",
                    description:
                        "Unlock unbeatable discounts, freebies, and exclusive coupons at The Coupon Hive, your smart shopping destination! 🐝🛍",
                    images: [
                        {
                            url: "https://thecouponhive.com/isologo.png",
                            width: 300,
                            height: 300,
                            alt: "The Coupon Hive",
                            type: "image/png",
                        },
                    ],
                }}
            />
            {isMobile ? "" : <WhiteSpace visible />}
            {isMobile ? <SocialMedia /> : ""}
            <Box
                component={"div"}
                sx={{ display: "flex", justifyContent: "center" }}
            >
                <Grid
                    container
                    sx={{
                        width: Reduce_85
                            ? "90%"
                            : Reduce_80
                            ? "80%"
                            : Reduce_75
                            ? "75%"
                            : Reduce_70
                            ? "70%"
                            : "100%",
                    }}
                >
                    <Grid item xs={12} sm={9} lg={10} padding={1}>
                        <Content
                            title="Last Updates"
                            data={lastUpdates}
                            loading={loadLastUpdates}
                        />

                        {/* {amazon ? (
                            <>
                                <WhiteSpace visible />
                                <Content
                                    title="Amazon"
                                    data={amazon}
                                    loading={false}
                                />
                            </>
                        ) : (
                            ""
                        )} */}

                        {kohls ? (
                            <>
                                <WhiteSpace visible />
                                <Content
                                    title="Kohl's"
                                    data={kohls}
                                    loading={false}
                                />
                            </>
                        ) : (
                            ""
                        )}

                        {macys ? (
                            <>
                                <WhiteSpace visible />
                                <Content
                                    title="Macy's"
                                    data={macys}
                                    loading={false}
                                />
                            </>
                        ) : (
                            ""
                        )}

                        {woot ? (
                            <>
                                <WhiteSpace visible />
                                <Content
                                    title="Woot"
                                    data={woot}
                                    loading={false}
                                />
                            </>
                        ) : (
                            ""
                        )}

                        {walmart ? (
                            <>
                                <WhiteSpace visible />
                                <Content
                                    title="Walmart"
                                    data={walmart}
                                    loading={false}
                                />
                            </>
                        ) : (
                            ""
                        )}
                    </Grid>

                    <Grid item xs={12} sm={3} lg={2}>
                        {!isMobile ? "" : <WhiteSpace visible />}
                        <AsideSection />
                    </Grid>
                </Grid>
            </Box>
            {isMobile ? "" : <WhiteSpace visible />}
            {!isMobile ? "" : <WhiteSpace visible />}
        </Layout>
    );
}

export async function getServerSideProps() {
    const amz = await fetch(
        `${process.env.NEXTAUTH_URL}/api/product?pageNumber=1&pageSize=8&store=amazon&active=true`
    );

    const kls = await fetch(
        `${process.env.NEXTAUTH_URL}/api/product?pageNumber=1&pageSize=8&store=kohl's&active=true`
    );

    const mcys = await fetch(
        `${process.env.NEXTAUTH_URL}/api/product?pageNumber=1&pageSize=8&store=macy's&active=true`
    );

    const wal = await fetch(
        `${process.env.NEXTAUTH_URL}/api/product?pageNumber=1&pageSize=8&store=walmart&active=true`
    );

    const wt = await fetch(
        `${process.env.NEXTAUTH_URL}/api/product?pageNumber=1&pageSize=8&store=woot&active=true`
    );

    const amazon = await amz.json();
    const kohls = await kls.json();
    const macys = await mcys.json();
    const walmart = await wal.json();
    const woot = await wt.json();

    return {
        props: {
            amazon: amazon.data,
            kohls: kohls.data,
            macys: macys.data,
            walmart: walmart.data,
            woot: woot.data,
        },
    };
}
