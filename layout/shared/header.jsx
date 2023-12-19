/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Box,
  Grid,
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
  ListItemButton,
  useMediaQuery,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import MenuIcon from "@mui/icons-material/Menu";

import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function NavHeader() {
  const isMobile = useMediaQuery("(max-width: 900px)");

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [applyStyles, setApplyStyles] = useState(false); // Estado para aplicar los estilos

  const styles = {
    logo: {
      maxWidth: "300px",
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

  const toggleDrawer = (open) => (event) => {
    event.preventDefault();
    setIsDrawerOpen(open);
  };

  useEffect(() => {
    setApplyStyles(true);
  }, []);

  return (
    <Box id="header">
      <Box
        sx={{
          
          background: "#fff",
          boxShadow: 5,
          border: 1,
          borderColor: "gray",
        }}
      >
        <Grid container sx={{ display: isMobile ? "flex" : "none" }}>
          <Grid item xs={3} textAlign={isMobile ? "left" : "center"}>
            <Link href="/">
              <img style={styles.logo} src="/logo.png" alt="Logo" />
            </Link>
          </Grid>
          <Grid
            item
            xs={9}
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box sx={styles.menuIcon}>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                onClick={toggleDrawer(true)}
              >
                <MenuIcon sx={{ fontSize: "2.2rem" }} />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
        {applyStyles && !isMobile && (
          <Grid container spacing={2}>
            <Grid item xs={2} textAlign={"center"} alignItems={"center"}>
              <Link href="/">
                <img style={styles.logo} src="/logo.png" alt="Logo" />
              </Link>
            </Grid>
            <Grid item xs={8} id="grid-menu">
              <List
                sx={{
                  display: "flex",
                  flexDirection: "row",
                }}
              >
                <ListItem disablePadding>
                  <ListItemButton href="/" sx={styles.menuLink}>
                    Home
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton href="/deals?page=1" sx={styles.menuLink}>
                    Deals
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton href="/stores" sx={styles.menuLink}>
                    Stores
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton href="/disclosure" sx={styles.menuLink}>
                    Disclosure
                  </ListItemButton>
                </ListItem>
              </List>
            </Grid>
            <Grid
              item
              xs={2}
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: "300px",
                }}
              >
                <List>
                  <ListItem>
                    <ListItemText
                      sx={isMobile ? { textAlign: "center" } : null}
                    >
                      <Link
                        style={styles.menuLink}
                        href="https://www.facebook.com/fulldealsusa"
                      >
                        <FacebookIcon
                          sx={{ fontSize: "32px", fill: "#4267b2" }}
                        />
                      </Link>
                    </ListItemText>

                    
                    <ListItemText
                      sx={isMobile ? { textAlign: "center" } : null}
                    >
                      <Link
                        style={styles.menuLink}
                        href="https://t.me/fulldeal"
                      >
                        <TelegramIcon
                          sx={{ fontSize: "32px", fill: "#0088cc" }}
                        />
                      </Link>
                    </ListItemText>
                    
                  </ListItem>
                </List>
              </Box>
            </Grid>
          </Grid>
        )}
      </Box>

      <Drawer anchor="right" open={isDrawerOpen} onClose={toggleDrawer(false)}>
        <List
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <ListItem disablePadding divider>
            <IconButton onClick={toggleDrawer(false)}>
              <ChevronRightIcon fontSize="large" />
            </IconButton>
          </ListItem>

          <ListItem disablePadding divider>
            <ListItemButton href="/" sx={styles.menuLink}>
              Home
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding divider>
            <ListItemButton href="/deals" sx={styles.menuLink}>
              Deals
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding divider>
            <ListItemButton href="/stores" sx={styles.menuLink}>
              Stores
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton href="/disclosure" sx={styles.menuLink}>
              Disclosure
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </Box>
  );
}
