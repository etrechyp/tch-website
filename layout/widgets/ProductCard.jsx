"use client";

import {
  Typography,
  Button,
  ButtonBase,
  Paper,
  Grid,
  Tooltip,
  Fade,
  Box,
  useMediaQuery,
} from "@mui/material";
import Link from "next/link";
import Skeleton from "@mui/material/Skeleton";

export default function ProductCard({ product, loading }) {
  const isMobile = useMediaQuery("(max-width: 600px)");

  const data = (product, loading) =>
    !product && !loading ? null : (
      <Paper
        sx={{
          padding: 1,
          border: "solid 1px #d9d9d9",
          boxShadow: 5,
        }}
      >
        <Grid container spacing={2} sx={{ margin: "auto", width: "auto" }}>
          <Grid
            id="item-imagen"
            item
            xs={isMobile ? 4 : 12}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ButtonBase
              title={product?.name}
              sx={{ width: "100%" }}
              disabled={loading}
            >
              {Array.isArray(product?.images) && product?.images.length > 0 ? (
                <Link href={"/product/" + product?._id}>
                  <img
                    src={product?.images[0]}
                    width={isMobile ? 100 : 150}
                    height={isMobile ? 100 : 150}
                    alt={product?.name}
                    style={{
                      objectFit: "contain",
                    }}
                  />
                </Link>
              ) : (
                <Skeleton
                  variant="rectangular"
                  width={"100%"}
                  height={isMobile ? 100 : 150}
                  sx={{ bgcolor: "#C8C8C8" }}
                />
              )}
            </ButtonBase>
          </Grid>
          <Grid item xs={isMobile ? 8 : 12} id="item-body">
            <Box pl={isMobile ? 1 : ""} pr={isMobile ? 1 : ""}>
              <Tooltip
                title={product?.name}
                placement="top"
                arrow
                TransitionComponent={Fade}
                TransitionProps={{ timeout: 800 }}
              >
                <Box
                  component="div"
                  sx={{
                    fontSize: 14,
                    fontWeight: "bold",
                    display: "-webkit-box",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    WebkitBoxOrient: "vertical",
                    WebkitLineClamp: "2",
                    minHeight: 43,
                  }}
                >
                  {product?.name ? (
                    product?.name
                  ) : (
                    <>
                      <Skeleton variant="text" sx={{ fontSize: 12 }} />
                      <Skeleton variant="text" sx={{ fontSize: 12 }} />
                    </>
                  )}
                </Box>
              </Tooltip>
              {product?.createdAt ? (
                <Typography
                  variant="subtitle2"
                  align="center"
                  component={"div"}
                  maxHeight={15}
                >
                  {new Date(product?.createdAt).toDateString()}
                </Typography>
              ) : (
                <Skeleton variant="text" sx={{ fontSize: 12 }} />
              )}
            </Box>
            <Box pl={isMobile ? 1 : ""}>
              {product?.sitePrice ? (
                <Typography
                  variant="caption"
                  component="div"
                  color="black"
                  fontSize={12}
                  height={12}
                  sx={{ textDecoration: "line-through" }}
                >
                  {`$${product?.sitePrice.toFixed(2)}`}
                </Typography>
              ) : loading ? (
                <Skeleton />
              ) : (
                <div style={{ height: 12 }}></div>
              )}
              {product?.price ? (
                <Typography
                  variant="h6"
                  component="div"
                  color="green"
                  fontWeight="bold"
                  height={25}
                  fontSize={16}
                >
                  {`Now $${product?.price.toFixed(2)}`}
                </Typography>
              ) : loading ? (
                <Skeleton />
              ) : (
                <div style={{ height: 25 }}></div>
              )}
            </Box>
            <Box
              pl={isMobile ? 1 : ""}
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-around",
              }}
            >
              {product?.store_details.length > 0 &&
              product?.store_details !== undefined ? (
                <Link
                  target={"_blank"}
                  href={product?.store_details[0].aff_link}
                  style={{
                    width: "50%",
                    alignItems: "center",
                    display: "flex",
                  }}
                >
                  <img
                    src={product?.store_details[0]?.image}
                    height={20}
                    width={25}
                    alt={product?.name}
                    style={{ objectFit: "contain", width: "75%" }}
                  />
                </Link>
              ) : !loading && product?.store_details === undefined ? (
                <div style={{ width: "25%", height: "20px", padding: 1 }}></div>
              ) : (
                <Skeleton width={"25%"} />
              )}
              <Tooltip arrow title="GO TO DEAL!" placement="bottom">
                <Button
                  sx={{
                    width: "50%",
                    fontSize: 10,
                    fontWeight: "bold",
                    p: 0,
                    m: 0,
                  }}
                  variant="contained"
                  href={"/product/" + product?._id}
                  disabled={product?._id ? false : true}
                >
                  See Deal
                </Button>
              </Tooltip>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    );

  return data(product, loading);
}
