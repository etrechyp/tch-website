"use client";

import { Box, Grid, useMediaQuery } from "@mui/material";
import AsideSection from "@/layout/shared/aside";
import ProductID from "@/layout/ProductID";
import Layout from "../../layout/Layuot";
import { NextSeo } from "next-seo";
import WhiteSpace from "../../layout/shared/whiteSpace";
import SocialMedia from "../../layout/shared/socialMedia";

export default function ProductPage({ product }) {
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
        title={product?.name ?? "Fulldealsusa.com"}
        description={product?.name ?? `Fulldealsusa.com`}
        openGraph={{
          siteName: "Fulldealsusa",
          type: "article",
          url: `https://www.fulldealsusa.com/product/${product?._id}`,
          title: product?.name ?? "Fulldealsusa.com",
          description:
            product?.name ??
            "Get the best deals at Fulldealsusa.com, DEALS, OFFERS, PROMOTIONS and MORE...",
          images: [
            {
              url:
                product?.images[0] ?? "https://www.fulldealsusa.com/logo.png",
              width: 300,
              height: 300,
              alt: product?.name ?? "Fulldealsusa.com",
              type: ["image/webp", "image/jpg", "image/png"],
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
          spacing={2}
        >
          <Grid item xs={12} sm={9}>
            <ProductID product={product} />
          </Grid>
          <Grid item xs={12} sm={3}>
            <AsideSection />
          </Grid>
        </Grid>
      </Box>
      {isMobile ? "" : <WhiteSpace visible />}
      {!isMobile ? "" : <WhiteSpace visible />}
    </Layout>
  );
}

export async function getStaticProps({ params }) {
  const { id } = params;

  const res = await fetch(`https://www.fulldealsusa.com/api/product/${id}`);
  const { product } = await res.json();

  return { props: { product }, revalidate: 10 };
}

export async function getStaticPaths() {
  const res = await fetch(
    "https://www.fulldealsusa.com/api/product?getAll=true"
  );
  const { data } = await res.json();

  const paths = data.map((post) => ({
    params: { id: post._id },
  }));

  return { paths, fallback: "blocking" };
}
