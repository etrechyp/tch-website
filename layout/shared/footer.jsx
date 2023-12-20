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
                                <img
                                    style={styles.logo}
                                    src="/logo-2.png"
                                    alt="logo"
                                />
                            </Link>
                        </Grid>

                        <Grid item xs={isMobile ? 12 : 5}>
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
                                                    sx={
                                                        isMobile
                                                            ? {
                                                                  textAlign:
                                                                      "center",
                                                              }
                                                            : null
                                                    }
                                                >
                                                    <Link
                                                        style={styles.menuLink}
                                                        href="/"
                                                    >
                                                        Home
                                                    </Link>
                                                </ListItemText>
                                            </ListItem>
                                            <ListItem style={styles.listCell}>
                                                <ListItemText
                                                    sx={
                                                        isMobile
                                                            ? {
                                                                  textAlign:
                                                                      "center",
                                                              }
                                                            : null
                                                    }
                                                >
                                                    <Link
                                                        style={styles.menuLink}
                                                        href="/deals"
                                                    >
                                                        Deals
                                                    </Link>
                                                </ListItemText>
                                            </ListItem>
                                            <ListItem style={styles.listCell}>
                                                <ListItemText
                                                    sx={
                                                        isMobile
                                                            ? {
                                                                  textAlign:
                                                                      "center",
                                                              }
                                                            : null
                                                    }
                                                >
                                                    <Link
                                                        style={styles.menuLink}
                                                        href="/stores"
                                                    >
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
                                                    sx={
                                                        isMobile
                                                            ? {
                                                                  textAlign:
                                                                      "center",
                                                              }
                                                            : null
                                                    }
                                                >
                                                    <Link
                                                        style={styles.menuLink}
                                                        href="/disclosure"
                                                    >
                                                        Afilliate Disclosure
                                                    </Link>
                                                </ListItemText>
                                            </ListItem>
                                            <ListItem style={styles.listCell}>
                                                <ListItemText
                                                    sx={
                                                        isMobile
                                                            ? {
                                                                  textAlign:
                                                                      "center",
                                                              }
                                                            : null
                                                    }
                                                >
                                                    <Link
                                                        style={styles.menuLink}
                                                        href="/privacy-policy"
                                                    >
                                                        Privacy Policy
                                                    </Link>
                                                </ListItemText>
                                            </ListItem>
                                            <ListItem style={styles.listCell}>
                                                <ListItemText
                                                    sx={
                                                        isMobile
                                                            ? {
                                                                  textAlign:
                                                                      "center",
                                                              }
                                                            : null
                                                    }
                                                >
                                                    <Link
                                                        style={styles.menuLink}
                                                        href="/return-policy"
                                                    >
                                                        Return Policy
                                                    </Link>
                                                </ListItemText>
                                            </ListItem>
                                            <ListItem style={styles.listCell}>
                                                <ListItemText
                                                    sx={
                                                        isMobile
                                                            ? {
                                                                  textAlign:
                                                                      "center",
                                                              }
                                                            : null
                                                    }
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

                        <Grid item xs={isMobile ? 12 : 3}>
                            {applyStyles && (
                                // Aplicar estilos cuando applyStyles sea verdadero
                                <List>
                                    <ListItem>
                                        <ListItemText
                                            sx={
                                                isMobile
                                                    ? { textAlign: "center" }
                                                    : null
                                            }
                                        >
                                            <Link
                                                style={styles.menuLink}
                                                href="https://www.facebook.com/thecouponhive"
                                            >
                                                <FacebookIcon
                                                    sx={{
                                                        fontSize: "32px",
                                                        fill: "#4267b2",
                                                    }}
                                                />
                                            </Link>
                                        </ListItemText>
                                        <ListItemText
                                            sx={
                                                isMobile
                                                    ? { textAlign: "center" }
                                                    : null
                                            }
                                        >
                                            <Link
                                                style={styles.menuLink}
                                                href="https://www.instagram.com/thecouponhive/"
                                            >
                                                <InstagramIcon
                                                    sx={{
                                                        fontSize: "32px",
                                                        fill: "#f44070",
                                                    }}
                                                />
                                            </Link>
                                        </ListItemText>
                                        <ListItemText
                                            sx={
                                                isMobile
                                                    ? { textAlign: "center" }
                                                    : null
                                            }
                                        >
                                            <Link
                                                style={styles.menuLink}
                                                href="https://www.tiktok.com/@thecouponhive"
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
                                        <ListItemText
                                            sx={
                                                isMobile
                                                    ? { textAlign: "center" }
                                                    : null
                                            }
                                        >
                                            <Link
                                                style={styles.menuLink}
                                                href="https://t.me/TheCouponhive"
                                            >
                                                <TelegramIcon
                                                    sx={{
                                                        fontSize: "32px",
                                                        fill: "#0088cc",
                                                    }}
                                                />
                                            </Link>
                                        </ListItemText>
                                        <ListItemText>
                                            <Link
                                                style={styles.menuLink}
                                                href="https://www.x.com/TheCouponHive"
                                            >
                                                <svg
                                                    version="1.1"
                                                    id="svg5"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    xmlnsXlink="http://www.w3.org/1999/xlink"
                                                    width="32px"
                                                    height="32px"
                                                    viewBox="0 0 1668.56 1221.19"
                                                    style={{
                                                        enableBackground:
                                                            "new 0 0 1668.56 1221.19",
                                                    }}
                                                    xmlSpace="preserve"
                                                >
                                                    <g
                                                        id="layer1"
                                                        transform="translate(52.390088,-25.058597)"
                                                    >
                                                        <path
                                                            id="path1009"
                                                            d="M283.94,167.31l386.39,516.64L281.5,1104h87.51l340.42-367.76L984.48,1104h297.8L874.15,558.3l361.92-390.99 h-87.51l-313.51,338.7l-253.31-338.7H283.94z M412.63,231.77h136.81l604.13,807.76h-136.81L412.63,231.77z"
                                                        />
                                                    </g>
                                                </svg>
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
                        <p style={styles.copyright}>The Coupon Hive {currentYear}</p>
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
}
