"use client";

import StoreCard from "./widgets/storeCard";
import { useState, useEffect } from "react";
import { Container, Grid, Typography } from "@mui/material";

export default function StoresLayout() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    fetch("/api/stores")
      .then((res) => res.json())
      .then((res) => {
        setStores(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <Container fixed>
      <Typography variant="h5">Stores</Typography>
      <Grid container spacing={2}>
        {stores.map((store) => (
          <Grid item xs={6} sm={4} lg={3} xl={2} key={"store-" + store._id}>
            <StoreCard store={store} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
