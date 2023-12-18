"use client";

import { useState, useEffect } from "react";
import { NextSeo } from "next-seo";
import { Grid, useMediaQuery, Box } from "@mui/material";
import AsideSection from "../layout/shared/aside";
import SocialMedia from "../layout/shared/socialMedia";
import Layout from "../layout/Layuot";
import Content from "../layout/shared/content";
import WhiteSpace from "../layout/shared/whiteSpace";

export default function IndexPage({ amazon, walmart, ebay }) {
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
        title="Welcome to Fulldealsusa"
        description="Get the best deals at Fulldealsusa.com, DEALS, OFFERS, PROMOTIONS and MORE..."
        openGraph={{
          siteName: "Fulldealsusa",
          type: "website",
          url: "https://www.fulldealsusa.com",
          title: "Fulldealsusa.com | Home",
          description:
            "fulldealsusa.com - the best site for deals, freebies and more...",
          images: [
            {
              url: "https://www.fulldealsusa.com/logo.png",
              width: 300,
              height: 300,
              alt: "Fulldealsusa.com",
              type: "image/png",
            },
          ],
        }}
      />
      {isMobile ? "" : <WhiteSpace visible />}
      {isMobile ? <SocialMedia /> : ""}
      <Box component={"div"} sx={{ display: "flex", justifyContent: "center" }}>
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

            {amazon ? (
              <>
                <WhiteSpace visible />
                <Content title="Amazon" data={amazon} loading={false} />
              </>
            ) : (
              ""
            )}

            {walmart ? (
              <>
                <WhiteSpace visible />
                <Content title="Walmart" data={walmart} loading={false} />
              </>
            ) : (
              ""
            )}

            {ebay ? (
              <>
                <WhiteSpace visible />
                <Content title="Ebay" data={ebay} loading={false} />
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

  const wal = await fetch(
    `${process.env.NEXTAUTH_URL}/api/product?pageNumber=1&pageSize=8&store=walmart&active=true`
  );

  const eb = await fetch(
    `${process.env.NEXTAUTH_URL}/api/product?pageNumber=1&pageSize=8&store=ebay&active=true`
  );

  const amazon = await amz.json();
  const walmart = await wal.json();
  const ebay = await eb.json();

  return {
    props: {
      amazon: amazon.data,
      walmart: walmart.data,
      ebay: ebay.data,
    },
  };
}
