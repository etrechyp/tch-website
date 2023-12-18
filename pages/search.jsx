"use client";

import { NextSeo } from "next-seo";
import { useRouter } from "next/router";
import { Grid, useMediaQuery, Box } from "@mui/material";
import AsideSection from "@/layout/shared/aside";
import SearchBar from "@/layout/widgets/searchBar";
import SearchResults from "../layout/SearchResults";
import SocialMedia from "../layout/shared/socialMedia";
import Layout from "../layout/Layuot";
import WhiteSpace from "../layout/shared/whiteSpace";

export default function SearchPage() {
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

  const router = useRouter();
  const { query } = router;

  return (
    <Layout>
      <NextSeo
        title="Search Product"
        description="Search deals - the best site for deals, freebies and more..."
        openGraph={{
          siteName: "The Coupon Hive",
          type: "page",
          url: "https://thecouponhive.vercel.app/search",
          title: "Search Product",
          description:
            "Search deals - the best site for deals, freebies and more...",
          images: [
            {
              url: "https://thecouponhive.vercel.app/logo.png",
              width: 300,
              height: 300,
              alt: "https://thecouponhive.vercel.app/",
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
            <SearchBar />
            <SearchResults query={query} />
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
