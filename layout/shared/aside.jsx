/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import {
  Box,
  Button,
  Typography,
  useMediaQuery,
  List,
  ListItem,
  ListItemText,
  Skeleton,
} from "@mui/material";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";

export default function AsideSection() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  const isMobile = useMediaQuery("(max-width: 600px)");

  useEffect(() => {
    fetch("/api/stores")
      .then((res) => res.json())
      .then((res) => {
        if (res.data) {
          setStores(res?.data);
          setLoading(false);
        }
      });
  }, []);

  const handleStoreClick = (store) => {
    router.push(`/search?store=${store?.name}`);
  };

  return (
    <Box id="aside">
      <Typography
        gutterBottom
        variant="h5"
        component="div"
        sx={{
          textAlign: isMobile ? "center" : "",
          justifyContent: isMobile ? "center" : "",
        }}
      >
        Search by Stores
      </Typography>
      <List>
        <ListItem
          disablePadding
          onClick={() => handleStoreClick(stores[0])}
          sx={{
            cursor: "pointer",
            textAlign: isMobile ? "center" : "left",
            justifyContent: isMobile ? "center" : "",
          }}
        >
          {!loading && Array.isArray(stores) && stores.length > 0 ? (
            <ListItemText primary={stores[0]?.name} />
          ) : (
            <Skeleton
              variant="text"
              width={"50%"}
              sx={{ bgcolor: "#C8C8C8" }}
            />
          )}
        </ListItem>
        <ListItem
          disablePadding
          onClick={() => handleStoreClick(stores[1])}
          sx={{
            cursor: "pointer",
            textAlign: isMobile ? "center" : "left",
            justifyContent: isMobile ? "center" : "",
          }}
        >
          {!loading && Array.isArray(stores) && stores.length > 0 ? (
            <ListItemText primary={stores[1]?.name} />
          ) : (
            <Skeleton
              variant="text"
              width={"50%"}
              sx={{ bgcolor: "#C8C8C8" }}
            />
          )}
        </ListItem>
        <ListItem
          disablePadding
          onClick={() => handleStoreClick(stores[2])}
          sx={{
            cursor: "pointer",
            textAlign: isMobile ? "center" : "left",
            justifyContent: isMobile ? "center" : "",
          }}
        >
          {!loading && Array.isArray(stores) && stores.length > 0 ? (
            <ListItemText primary={stores[2]?.name} />
          ) : (
            <Skeleton
              variant="text"
              width={"50%"}
              sx={{ bgcolor: "#C8C8C8" }}
            />
          )}
        </ListItem>
        <ListItem
          disablePadding
          onClick={() => handleStoreClick(stores[3])}
          sx={{
            cursor: "pointer",
            textAlign: isMobile ? "center" : "left",
            justifyContent: isMobile ? "center" : "",
          }}
        >
          {!loading && Array.isArray(stores) && stores.length > 0 ? (
            <ListItemText primary={stores[3]?.name} />
          ) : (
            <Skeleton
              variant="text"
              width={"50%"}
              sx={{ bgcolor: "#C8C8C8" }}
            />
          )}
        </ListItem>
        <ListItem
          disablePadding
          onClick={() => handleStoreClick(stores[4])}
          sx={{
            cursor: "pointer",
            textAlign: isMobile ? "center" : "left",
            justifyContent: isMobile ? "center" : "",
          }}
        >
          {!loading && Array.isArray(stores) && stores.length > 0 ? (
            <ListItemText primary={stores[4]?.name} />
          ) : (
            <Skeleton
              variant="text"
              width={"50%"}
              sx={{ bgcolor: "#C8C8C8" }}
            />
          )}
        </ListItem>
        <ListItem
          disablePadding
          onClick={() => handleStoreClick(stores[5])}
          sx={{
            cursor: "pointer",
            textAlign: isMobile ? "center" : "left",
            justifyContent: isMobile ? "center" : "",
          }}
        >
          {!loading && Array.isArray(stores) && stores.length > 0 ? (
            <ListItemText primary={stores[5]?.name} />
          ) : (
            <Skeleton
              variant="text"
              width={"50%"}
              sx={{ bgcolor: "#C8C8C8" }}
            />
          )}
        </ListItem>
        <ListItem
          disablePadding
          onClick={() => handleStoreClick(stores[6])}
          sx={{
            cursor: "pointer",
            textAlign: isMobile ? "center" : "left",
            justifyContent: isMobile ? "center" : "left",
          }}
        >
          {!loading && Array.isArray(stores) && stores.length > 0 ? (
            <ListItemText primary={stores[6]?.name} />
          ) : (
            <Skeleton
              variant="text"
              width={"50%"}
              sx={{ bgcolor: "#C8C8C8" }}
            />
          )}
        </ListItem>
        <ListItem
          disablePadding
          onClick={() => router.push("/stores")}
          sx={{
            cursor: "pointer",
            justifyContent: isMobile ? "center" : "left",
          }}
        >
          {!loading && Array.isArray(stores) && stores.length > 0 ? (
            <Button
              variant="outlined"
              sx={{
                width: { xs: "60%", sm: "80%", lg: "80%" },
                mt: 2,
                mb: 5,
                fontWeight: "bold",
              }}
              endIcon={<KeyboardArrowRight />}
            >
              All Stores
            </Button>
          ) : (
            <Skeleton
              variant="text"
              width={"50%"}
              sx={{ bgcolor: "#C8C8C8" }}
            />
          )}
        </ListItem>
      </List>
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: isMobile ? "center" : "" }}>
          <Skeleton
            variant="text"
            width={"50%"}
            sx={{
              bgcolor: "#C8C8C8",
            }}
          />
        </Box>
      ) : (
        <Box>
          <Box
            className="img-ad"
            display={"flex"}
            sx={{ justifyContent: isMobile ? "center" : "", margin: "5px" }}
          >
            <Link
              href="https://theblogcm.com/pbf/trackofr.asp?chnl=220363&ofr=1086764&uid="
              target="_blank"
            >
              <img
                src="/ads/theblogcm-square-ad.jpg"
                width={200}
                height={200}
                alt="fulldealsusa.com best site for deals"
              />
            </Link>
          </Box>
          <Box
            className="img-ad"
            display={"flex"}
            sx={{ justifyContent: isMobile ? "center" : "", margin: "5px" }}
          >
            <Link
              href="https://shareasale.com/u.cfm?d=1063218&amp;m=32794&amp;u=3243778&amp;afftrack="
              target="_blank"
            >
              <img
                src="/ads/xavage.jpg"
                width={200}
                height={200}
                alt="fulldealsusa.com best site for deals"
              />
            </Link>
          </Box>
        </Box>
      )}
    </Box>
  );
}
