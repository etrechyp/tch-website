"use client";

import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Link from "next/link";
import {
  Grid,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
} from "@mui/material";

export default function SocialMedia() {
  const isMobile = useMediaQuery("(max-width: 900px)");

  const styles = {
    logo: {
      width: "120px",
      height: "120px",
    },
    menuLink: {
      fontSize: 18,
      fontWeight: "bold",
      justifyContent: "center",
      textAlign: "center",
    },
    ad: {
      width: "180px",
      height: "140px",
      backgroundColor: "#ccc",
    },
    menuIcon: {
      textAlign: "right",
      width: "100%",
    },
  };

  return (
    <Grid container spacing={2} sx={{ justifyContent: "center" }}>
      <Grid item xs sm={6}>
        <List
          sx={{
            display: "flex",
            flexDirection: "row",
          }}
        >
          <ListItem>
            <ListItemText sx={isMobile ? { textAlign: "center" } : null}>
              <Link
                style={styles.menuLink}
                href="https://www.facebook.com/fulldealsusa"
              >
                <FacebookIcon sx={{ fontSize: "32px", fill: "#4267b2" }} />
              </Link>
            </ListItemText>
            <ListItemText sx={isMobile ? { textAlign: "center" } : null}>
              <Link
                style={styles.menuLink}
                href="https://www.instagram.com/fulldeals/"
              >
                <InstagramIcon
                  sx={{
                    fontSize: "32px",
                    fill: "#f44070",
                  }}
                />
              </Link>
            </ListItemText>
            <ListItemText sx={isMobile ? { textAlign: "center" } : null}>
              <Link
                style={styles.menuLink}
                href="https://www.tiktok.com/@fulldeals"
              >
                <svg
                  fill="#010101"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 50 50"
                  width="32px"
                  height="32px"
                >
                  <path d="M41,4H9C6.243,4,4,6.243,4,9v32c0,2.757,2.243,5,5,5h32c2.757,0,5-2.243,5-5V9C46,6.243,43.757,4,41,4z M37.006,22.323 c-0.227,0.021-0.457,0.035-0.69,0.035c-2.623,0-4.928-1.349-6.269-3.388c0,5.349,0,11.435,0,11.537c0,4.709-3.818,8.527-8.527,8.527 s-8.527-3.818-8.527-8.527s3.818-8.527,8.527-8.527c0.178,0,0.352,0.016,0.527,0.027v4.202c-0.175-0.021-0.347-0.053-0.527-0.053 c-2.404,0-4.352,1.948-4.352,4.352s1.948,4.352,4.352,4.352s4.527-1.894,4.527-4.298c0-0.095,0.042-19.594,0.042-19.594h4.016 c0.378,3.591,3.277,6.425,6.901,6.685V22.323z" />
                </svg>
              </Link>
            </ListItemText>
            <ListItemText sx={isMobile ? { textAlign: "center" } : null}>
              <Link style={styles.menuLink} href="https://t.me/fulldeal">
                <TelegramIcon sx={{ fontSize: "32px", fill: "#0088cc" }} />
              </Link>
            </ListItemText>
            <ListItemText sx={isMobile ? { textAlign: "center" } : null}>
              <Link
                style={styles.menuLink}
                href="https://chat.whatsapp.com/HS5KMMmJ11q7ba5mnQ1HYO"
              >
                <WhatsAppIcon sx={{ fontSize: "32px", fill: "#4fce5d" }} />
              </Link>
            </ListItemText>
            <ListItemText sx={isMobile ? { textAlign: "center" } : null}>
              <Link
                style={styles.menuLink}
                href="https://www.pinterest.com/fulldeals/"
              >
                <PinterestIcon sx={{ fontSize: "32px", fill: "#c8232c" }} />
              </Link>
            </ListItemText>
          </ListItem>
        </List>
      </Grid>
    </Grid>
  );
}
