"use client";

import { useEffect, useState } from "react";
import { Container, Grid, Typography, Box, Button } from "@mui/material";
import ProductCard from "./widgets/ProductCard";
import queryString from "query-string";

export default function SearchResults({ query }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = () => {
    setPage(page + 1);
  };

  const getData = (page, query) => {
    fetch(
      `/api/product?pageNumber=${page}&pageSize=24&${queryString.stringify(
        query
      )}&active=true`
    )
      .then((res) => res.json())
      .then((res) => {
        if (res.data) {
          page === 1
            ? setData(res.data)
            : setData((prevData) => [...prevData, ...res.data]);

          setLoading(false);
          setHasMore(res.data.length > 0);
        }
      })
      .catch((e) => {
        console.log(e)
        setLoading(false);
      });
  };

  useEffect(() => {
    if (data.length === 0 || page > 1) {
      getData(page, query);
    }

    getData(page, query);
  }, [query, page]);

  if (data.length === 0 && !loading) {
    return (
      <Container maxWidth="lg">
        <Grid container spacing={2}>
          <Grid item xs={12} lg={6} xl={4}>
            <h1>No results found</h1>
          </Grid>
        </Grid>
      </Container>
    );
  }

  return (
    <Container fixed>
      <Grid container>
        <Typography variant="h5">Search results:</Typography>
      </Grid>
      <Grid container spacing={2}>
        {data.map((product, i) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
            <ProductCard product={product} loading={loading} />
          </Grid>
        ))}
      </Grid>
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
    </Container>
  );
}
