"use client";

import { useRouter } from "next/router";
import { Card, CardActionArea, CardMedia } from "@mui/material";

export default function StoreCard({ store }) {
  const router = useRouter();

  const styles = {
    card: {
      height: "100%",
      width: "100%",
      display: "flex",
      alignItems: "center",
    },
    media: {
      padding: 1,
      textAlign: "center",
      margin: "10% 0",
    },
  };

  const handleClick = () => {
    router.push(`/search?store=${store?.name}`);
  };

  return (
    <CardActionArea sx={styles.card} onClick={handleClick} title={store?.name}>
      <Card sx={styles.card}>
        <CardMedia
          sx={styles.media}
          component="img"
          image={store?.image}
          alt={"fulldealsusa.com " + store?.name + " store"}
        />
      </Card>
    </CardActionArea>
  );
}
