"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/router";
import {
  AppBar,
  Box,
  Button,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import VisibilityIcon from "@mui/icons-material/Visibility";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";
import PersonIcon from "@mui/icons-material/Person";

const drawerWidth = 240;

export default function AdminDashboard({
  window,
  icons,
  dirPaths,
  renderSection,
  session,
  currentSection,
}) {
  const isMobile = useMediaQuery("(max-width:600px)");
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box>
      <Toolbar>
        <Typography sx={{ fontWeight: "bold" }}>FULLDEALSUSA.COM</Typography>
      </Toolbar>
      <Divider />
      <List sx={{ width: "100%" }}>
        {dirPaths.map((text, key) => (
          <ListItem key={text} disablePadding sx={{ fontWeight: "bold" }}>
            <ListItemButton
              onClick={() => {
                router.push(`/admin?view=${text}`, undefined, {
                  shallow: true,
                });
                {
                  isMobile ? handleDrawerToggle() : null;
                }
              }}
              sx={{
                bgcolor: currentSection === text ? "#DBDBDB" : "transparent",
              }}
            >
              <ListItemIcon>{icons[key]}</ListItemIcon>
              <ListItemText
                primary={text}
                primaryTypographyProps={{
                  color: "#383838",
                  fontWeight: "bold",
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List sx={{ position: "absolute", bottom: "0", width: "100%" }}>
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
          >
            <ListItemIcon>
              <LogoutOutlined />
            </ListItemIcon>
            <ListItemText
              primary="Sign Out"
              primaryTypographyProps={{
                color: "#383838",
                fontWeight: "bold",
              }}
            />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  const container =
    window !== undefined ? () => window().document.body : undefined;

  return (
    <Box>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            component="div"
            flex={1}
            sx={{ display: "flex", alignItems: "center" }}
          >
            {session && session?.user ? (
              <>
                <PersonIcon fontSize="medium" />
                {`${session.user.firstName}`}
              </>
            ) : (
              "Admin Panel"
            )}
          </Typography>
          <Button
            title="Visit Site"
            sx={{ color: "white" }}
            href="/"
            target="_blank"
          >
            <VisibilityIcon />
          </Button>
          <Button
            title="Log Out"
            sx={{ color: "white" }}
            onClick={() => {
              signOut({ callbackUrl: "/admin/login" });
            }}
          >
            <LogoutOutlined />
          </Button>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="NavbarFD"
      >
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Toolbar />

      <Box
        component="main"
        sx={{
          padding: isMobile ? 3 : 5,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          marginLeft: "auto",
        }}
      >
        {renderSection}
      </Box>
    </Box>
  );
}
