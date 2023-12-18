/* eslint-disable @next/next/no-img-element */
"use client";

import AsideSection from "@/layout/shared/aside";
import SearchBar from "@/layout/widgets/searchBar";
import { Box, Grid, Button, useMediaQuery } from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { NextSeo } from "next-seo";
import Content from "../layout/shared/content";
import WhiteSpace from "../layout/shared/whiteSpace";
import Layout from "../layout/Layuot";
import SocialMedia from "../layout/shared/socialMedia";

export default function DealsPage({ deals }) {
  const router = useRouter();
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

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [change, setChange] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = () => {
    setPage(page + 1);
    setChange(true);
  };

  useEffect(() => {
    if (page === 1) {
      setData(deals.data);
      setLoading(false);
    } else {
      if (change) {
        fetch(`/api/product?pageNumber=${page}&pageSize=24&active=true`)
          .then((res) => res.json())
          .then((res) => {
            if (res.data) {
              setData((current) => [...current, ...res.data]);
              router.push(`/deals?page=${page}`, undefined, {
                shallow: true,
              });

              setLoading(false);
              setChange(false);
              setHasMore(res.data.length > 0);
            }
          });
      }
    }
  }, [router, page, deals.data, change]);

  if (!data)
    return (
      <Box display="flex" justifyContent="center">
        <p>Get deals error</p>
      </Box>
    );

  return (
    <Layout>
      <NextSeo
        title="Fulldealsusa.com | Deals"
        description="All deals - the best site for deals, freebies and more..."
        openGraph={{
          url: "https://www.fulldealsusa.com/deals",
          title: "fulldealsusa.com | Deals",
          description:
            "All deals - the best site for deals, freebies and more...",
          images: [
            {
              url: "https://www.fulldealsusa.com/logo.png",
              width: 300,
              height: 300,
              alt: "fulldealsusa.com",
              type: "image/png",
            },
          ],
          siteName: "Fulldealsusa",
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
            <SearchBar />
            <Content title={"All Deals"} data={data} loading={loading} />
            <Box display="flex" justifyContent="center">
              {hasMore && (
                <Button
                  onClick={loadMore}
                  disabled={loading}
                  sx={{
                    width: { xs: "75%", sm: "auto" },
                    alignSelf: "center",
                    margin: "15px",
                    fontWeight: "bold",
                  }}
                >
                  Load More
                </Button>
              )}
            </Box>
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
  const deals = await (
    await fetch(
      `${process.env.NEXTAUTH_URL}/api/product?pageNumber=1&pageSize=24&active=true`
    )
  ).json();

  return { props: { deals } };
}
