"use client";

import StoresLayout from "@/layout/Stores";
import AsideSection from "@/layout/shared/aside";
import { Box, Grid, useMediaQuery } from "@mui/material";
import { NextSeo } from "next-seo";
import SocialMedia from "../layout/shared/socialMedia";
import WhiteSpace from "../layout/shared/whiteSpace";
import Layout from "../layout/Layuot";

export default function StoresPage() {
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

  return (
    <Layout>
      <NextSeo
        title="Fulldealsusa.com | Stores"
        description="fulldealsusa stores affiliate - the best site for deals, freebies and more..."
        openGraph={{
          siteName: "Fulldealsusa",
          type: "page",
          url: "https://www.fulldealsusa.com/stores",
          title: "fulldealsusa.com | Stores",
          description:
            "fulldealsusa stores affiliate - the best site for deals, freebies and more...",
          images: [
            {
              url: "https://www.fulldealsusa.com/logo.png",
              width: 300,
              height: 300,
              alt: "fulldealsusa.com",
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
          <Grid item xs={12} sm={9} lg={10}>
            <StoresLayout />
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
