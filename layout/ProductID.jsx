/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Box,
  Button,
  Grid,
  Typography,
  useMediaQuery,
  Tooltip,
  ButtonBase,
  Skeleton,
} from "@mui/material";
import LaunchIcon from "@mui/icons-material/Launch";
import ContentPasteIcon from "@mui/icons-material/ContentPaste";
import SocialMedia from "./shared/socialMedia";

export default function ProductID({ product }) {
  const [titleCode, setTitleCode] = useState("Copy Code!");
  const [openTooltip, setOpenTooltip] = useState(false);

  const isMobile = useMediaQuery("(max-width: 1199px)");
  const mobile = useMediaQuery("(max-width: 600px)");
  const isDesktop = useMediaQuery("(min-width:1024px)");
  const socialMediaQuery = useMediaQuery("(max-width: 900px)");

  const styles = {
    priceBox: {
      display: "flex",
      flexDirection: isMobile ? "row" : "column",
      justifyContent: isMobile ? "center" : "end",
      mt: 3,
      mb: 3,
    },
  };

  const formatHtmlContent = (content) => {
    return { __html: content };
  };

  return (
    <Box
      margin={1}
      padding={1}
      boxShadow={1}
      border={"solid 1px #d9d9d9"}
      borderRadius={1}
    >
      <Grid container>
        <Grid item xs={12} lg={6} display={"flex"} justifyContent={"center"}>
          <Box>
            <ButtonBase
              title={product?.name}
              disabled={!product ? true : false}
              sx={{
                padding: 1,
                borderRadius: 1,
                boxShadow: 3,
              }}
            >
              {Array.isArray(product?.images) && product?.images.length > 0 ? (
                <Link href={product?.aff_link} target="_blank">
                  <img
                    className="image-product-responsive"
                    src={product?.images[0]}
                    alt={product?.name}
                    width={400}
                    height={400}
                    style={{
                      boxShadow: 1,
                      borderRadius: 2,
                      borderColor: "#d9d9d9",
                    }}
                  />
                </Link>
              ) : !product && !Array.isArray(product?.images) ? (
                <div
                  className="image-product-responsive"
                  style={{ width: "400px", height: "400px" }}
                ></div>
              ) : (
                <Skeleton
                  variant="rectangular"
                  width={"400px"}
                  height={"400px"}
                  sx={{
                    bgcolor: "#C8C8C8",
                  }}
                />
              )}
            </ButtonBase>
          </Box>
        </Grid>
        <Grid
          item
          xs={12}
          lg={6}
          sx={{
            textAlign: isMobile ? "center" : "end",
          }}
        >
          <Box
            component={"div"}
            sx={{ m: mobile ? "" : 1, p: mobile ? "" : 1 }}
          >
            <Typography
              variant={isDesktop ? "subtitle1" : "subtitle2"}
              component="div"
              marginTop={mobile ? 3 : ""}
            >
              {product?.category?.name}
            </Typography>
            <Typography
              variant={isDesktop ? "subtitle1" : "subtitle2"}
              component="div"
            >
              {new Date(product?.createdAt).toDateString()}
            </Typography>
            <Typography
              variant={isDesktop ? "h4" : "h5"}
              component={"div"}
              sx={{
                mt: 1,
                mb: 1,
                pt: 1,
                pb: 1,
                fontWeight: "bold",
                textAlign: isMobile ? "center" : "",
              }}
            >
              {product?.name}
            </Typography>
            <Typography
              component={"div"}
              sx={{
                display: "flex",
                justifyContent: isMobile ? "center" : "end",
              }}
            >
              <img
                src={product?.store?.image}
                alt={product?.name}
                width={150}
                style={{ objectFit: "contain" }}
              />
            </Typography>
            <Typography variant="h6" component="div">
              {product?.description ? (
                <div
                  dangerouslySetInnerHTML={formatHtmlContent(
                    product?.description
                  )}
                ></div>
              ) : (
                ""
              )}
            </Typography>
            <Box sx={styles.priceBox}>
              <Typography
                variant="subtitle2"
                component="div"
                fontSize={16}
                sx={{
                  color: "black",
                  textDecoration: "line-through",
                }}
              >
                {product?.sitePrice ? `$${product?.sitePrice.toFixed(2)}` : ""}
              </Typography>
              <Typography
                variant="h6"
                component="div"
                fontSize={22}
                color="green"
                fontWeight="bold"
                margin={1}
              >
                {product?.price ? `Now $${product?.price.toFixed(2)}` : ""}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: isDesktop ? "end" : "center",
              }}
            >
              {product?.promoCode ? (
                <>
                  <Typography
                    component={"p"}
                    textAlign={"center"}
                    backgroundColor="#FFFDDA"
                    margin={1}
                    padding={1}
                    fontSize={15}
                    border="dotted 3px #D0552A"
                    fontWeight={"bold"}
                  >
                    {product?.promoCode}
                  </Typography>
                  <Tooltip
                    arrow
                    placement="top"
                    title={titleCode}
                    open={openTooltip}
                    onOpen={() => setOpenTooltip(true)}
                    onClose={() => {
                      setOpenTooltip(false);
                      setTitleCode("Copy Code!");
                    }}
                  >
                    <ButtonBase
                      sx={{ m: 0.5, p: 0.5 }}
                      onClick={() => {
                        setOpenTooltip(true);
                        navigator.clipboard.writeText(product?.promoCode);
                        setTitleCode("Copied!");
                      }}
                    >
                      <ContentPasteIcon fontSize="medium" />
                    </ButtonBase>
                  </Tooltip>
                </>
              ) : (
                ""
              )}
            </Box>
            <Box
              component={"div"}
              sx={{
                width: "88%",
                display: "inline-block",
                justifyContent: "center",
              }}
            >
              <Typography
                component="p"
                align="justify"
                fontSize={isDesktop ? 16 : 12}
                sx={{
                  backgroundColor: "#FFF7F7",
                  borderRadius: "5px",
                  boxShadow: 1,
                  m: 1,
                  p: 1,
                }}
              >
                {`Make sure you're following me! I'll be posting all the best deals
              as they drop! Never miss another HOT RUN DEAL AGAIN!`}
                <Tooltip arrow title="Join us Telegram Group" placement="top">
                  <ButtonBase
                    href="https://t.me/fulldeal"
                    target="_blank"
                    sx={{ color: "blue" }}
                  >
                    <strong>Join my Telegram Group</strong>
                  </ButtonBase>
                </Tooltip>{" "}
                where I post tons of online deals at{" "}
                <strong>70-80-90% off!</strong>
              </Typography>
            </Box>
            {product ? (
              <Tooltip arrow title="GO TO DEAL!" placement="bottom">
                <Button
                  variant="contained"
                  color="primary"
                  href={String(product?.aff_link)}
                  target="_blank"
                  sx={{
                    width: "150px",
                    mt: 3,
                    mr: 1,
                    fontWeight: "bold",
                  }}
                  endIcon={<LaunchIcon />}
                >
                  see deal
                </Button>
              </Tooltip>
            ) : (
              <Button
                variant="contained"
                color="primary"
                href={product?.aff_link}
                target="_blank"
                disabled
                sx={{
                  width: "150px",
                  mt: 3,
                  fontWeight: "bold",
                }}
                endIcon={<LaunchIcon />}
              >
                see deal
              </Button>
            )}
          </Box>
        </Grid>
      </Grid>

      {socialMediaQuery ? <SocialMedia /> : ""}

      <Grid
        container
        sx={{
          p: mobile ? 0 : 3,
          display: "grid",
          justifyContent: "center",
        }}
      >
        <Grid item m={3}>
          <Typography
            component="div"
            className="ProductIDbyUsing"
            sx={{
              p: 1,
              width: 728,
              height: "auto",
              backgroundColor: "#FFF7F7",
              borderRadius: "5px",
              borderLeft: "solid 5px",
              borderColor: "#50302A",
              boxShadow: 1,
              textAlign: "justify",
              fontWeight: "bold",
              fontSize: isDesktop ? 16 : 12,
            }}
          >
            {`By using the links on our site to purchase products, we may
              receive a small commission that helps us to find even more great
              deals and giveaways. Product prices and availability are accurate
              as of the date/time posted and are subject to change. This content
              is provided 'AS IS' and is subject to change or removal at any
              time. Promo codes, if any, may expire any time.`}
          </Typography>
        </Grid>
        <Grid item m={3}>
          <Box className="img-ad">
            <Link
              href="https://zulily.gfpv.net/c/2513487/615532/9643"
              target="_blank"
              id="615532"
            >
              <img src="/ads/zulily-ad.png" alt="" width={728} height={90} />
            </Link>
          </Box>
        </Grid>
        <Grid item m={3}>
          <Box className="img-ad">
            <Link
              href="https://zulily.gfpv.net/c/2513487/615532/9643"
              target="_blank"
              id="615532"
            >
              <img src="/ads/theblogcm-ad.jpg" alt="" width={728} height={90} />
            </Link>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
