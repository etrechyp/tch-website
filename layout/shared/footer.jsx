/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Container,
  Box,
  Grid,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function NavFooter() {
  const [applyStyles, setApplyStyles] = useState(false); // Estado para aplicar los estilos

  const styles = {
    logo: {
      width: "200px",
      height: "200px",
    },
    menuLink: {
      color: "#333",
      textDecoration: "none",
      fontSize: "16px",
    },
    listCell: {
      padding: "0px",
    },
    copyright: {
      fontSize: "12px",
      color: "#333",
    },
  };

  const isMobile = useMediaQuery("(max-width: 900px)");

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    // Esta función se ejecutará después de que el componente se monte en el DOM
    setApplyStyles(true); // Aplicar los estilos después de la carga
  }, []);

  return (
    <Box id="footer">
      <Box sx={{ background: "#f0f0f0" }}>
        <Container fixed>
          <Grid container alignItems="center">
            <Grid
              item
              xs={isMobile ? 12 : 4}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Link href="/">
                <img style={styles.logo} src="/logo-2.png" alt="logo" />
              </Link>
            </Grid>

            <Grid item xs={isMobile ? 12 : 6}>
              <Grid container alignItems="center">
                <Grid item xs={6}>
                  {applyStyles && (
                    // Aplicar estilos cuando applyStyles sea verdadero
                    <List
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <ListItem style={styles.listCell}>
                        <ListItemText
                          sx={isMobile ? { textAlign: "center" } : null}
                        >
                          <Link style={styles.menuLink} href="/">
                            Home
                          </Link>
                        </ListItemText>
                      </ListItem>
                      <ListItem style={styles.listCell}>
                        <ListItemText
                          sx={isMobile ? { textAlign: "center" } : null}
                        >
                          <Link style={styles.menuLink} href="/deals">
                            Deals
                          </Link>
                        </ListItemText>
                      </ListItem>
                      <ListItem style={styles.listCell}>
                        <ListItemText
                          sx={isMobile ? { textAlign: "center" } : null}
                        >
                          <Link style={styles.menuLink} href="/stores">
                            Stores
                          </Link>
                        </ListItemText>
                      </ListItem>
                    </List>
                  )}
                </Grid>

                <Grid item xs={6}>
                  {applyStyles && (
                    // Aplicar estilos cuando applyStyles sea verdadero
                    <List
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <ListItem style={styles.listCell}>
                        <ListItemText
                          sx={isMobile ? { textAlign: "center" } : null}
                        >
                          <Link style={styles.menuLink} href="/disclosure">
                            Afilliate Disclosure
                          </Link>
                        </ListItemText>
                      </ListItem>
                      <ListItem style={styles.listCell}>
                        <ListItemText
                          sx={isMobile ? { textAlign: "center" } : null}
                        >
                          <Link style={styles.menuLink} href="/privacy-policy">
                            Privacy Policy
                          </Link>
                        </ListItemText>
                      </ListItem>
                      <ListItem style={styles.listCell}>
                        <ListItemText
                          sx={isMobile ? { textAlign: "center" } : null}
                        >
                          <Link style={styles.menuLink} href="/return-policy">
                            Return Policy
                          </Link>
                        </ListItemText>
                      </ListItem>
                      <ListItem style={styles.listCell}>
                        <ListItemText
                          sx={isMobile ? { textAlign: "center" } : null}
                        >
                          <Link
                            style={styles.menuLink}
                            href="/disclaimer-policy"
                          >
                            Disclaimer Policy
                          </Link>
                        </ListItemText>
                      </ListItem>
                    </List>
                  )}
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={isMobile ? 12 : 2}>
              {applyStyles && (
                // Aplicar estilos cuando applyStyles sea verdadero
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
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Box sx={{ background: "#BFBFBF" }}>
        <Container fixed>
          <Grid container justifyContent="center" alignItems="center">
            <p style={styles.copyright}>
              © {currentYear}
            </p>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
