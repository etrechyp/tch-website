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
            maxWidth: "280px",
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
                            <img
                                style={styles.logo}
                                src="/logo.png"
                                alt="Logo"
                            />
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
                        <Grid
                            item
                            xs={4}
                            textAlign={"center"}
                            alignItems={"center"}
                        >
                            <Link href="/">
                                <img
                                    style={styles.logo}
                                    src="/logo.png"
                                    alt="Logo"
                                />
                            </Link>
                        </Grid>
                        <Grid item xs={5} id="grid-menu">
                            <List
                                sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                }}
                            >
                                <ListItem disablePadding>
                                    <ListItemButton
                                        href="/"
                                        sx={styles.menuLink}
                                    >
                                        Home
                                    </ListItemButton>
                                </ListItem>
                                <ListItem disablePadding>
                                    <ListItemButton
                                        href="/deals?page=1"
                                        sx={styles.menuLink}
                                    >
                                        Deals
                                    </ListItemButton>
                                </ListItem>
                                <ListItem disablePadding>
                                    <ListItemButton
                                        href="/stores"
                                        sx={styles.menuLink}
                                    >
                                        Stores
                                    </ListItemButton>
                                </ListItem>
                                <ListItem disablePadding>
                                    <ListItemButton
                                        href="/disclosure"
                                        sx={styles.menuLink}
                                    >
                                        Disclosure
                                    </ListItemButton>
                                </ListItem>
                            </List>
                        </Grid>
                        <Grid
                            item
                            xs={3}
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
                                        <ListItemText
                                            sx={
                                                isMobile
                                                    ? { textAlign: "center" }
                                                    : null
                                            }
                                        >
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
                            </Box>
                        </Grid>
                    </Grid>
                )}
            </Box>

            <Drawer
                anchor="right"
                open={isDrawerOpen}
                onClose={toggleDrawer(false)}
            >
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
