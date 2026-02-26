// src/layouts/MainLayout.jsx
import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Box,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
  AppBar,
  Toolbar,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import DashboardIcon from "@mui/icons-material/Dashboard";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DescriptionIcon from "@mui/icons-material/Description";
import useSnackbar from "../components/useSnackbar";
import { logoutUser } from "../api";
import useAuthStore from "../store/useAuthStore";

const drawerWidth = 250;

const MainLayout = () => {
  const user = useAuthStore((s) => s.user);
  const userRole = user?.role;
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const { snackbar, showSnackbar, closeSnackbar } = useSnackbar();

  const navItems = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    ...(userRole === "USER"
      ? [
          {
            label: "Upload Document",
            icon: <UploadFileIcon />,
            path: "/upload",
          },
        ]
      : []),
    {
      label: "Documents",
      icon: <DescriptionIcon />,
      path: "/documents",
    },
  ];

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const handleLogout = async () => {
    try {
      const res = await logoutUser();
      if (res.success) {
        showSnackbar(res.message, "success");
        navigate("/login");
      } else {
        showSnackbar(res.message, "error");
      }
    } catch (err) {
      showSnackbar("Logout failed", "error");
    }
  };

  // Sidebar content (no extra padding here)
  const drawerContent = (
    <Box
      sx={{
        width: drawerWidth,
        bgcolor: "#013E7D",
        color: "#fff",
        height: "100%",
        boxSizing: "border-box",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      <List>
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <ListItemButton
              key={item.label}
              onClick={() => {
                navigate(item.path);
                if (isMobile) setMobileOpen(false);
              }}
              sx={{
                bgcolor: isActive ? "primary.dark" : "transparent",
                borderLeft: isActive
                  ? "4px solid #ff6d00"
                  : "4px solid transparent",
                "&:hover": {
                  bgcolor: isActive ? "primary.dark" : "primary.light",
                },
                color: "#fff",
                borderRadius: "0 8px 8px 0",
              }}
            >
              <ListItemIcon sx={{ color: "#fff" }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );

  // Hide account icon on login/register
  const hideAccount =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", overflowX: "hidden" }}>
      {/* Header */}
      <AppBar
        position="fixed"
        color="inherit"
        elevation={2}
        sx={{ zIndex: 1400 }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* Mobile menu button */}
            {isMobile && (
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 1 }}
              >
                <MenuIcon />
              </IconButton>
            )}

            {/* Logo */}
            <img
              src={isMobile ? "/favicon.png" : "/assets/logo.png"}
              alt="Logo"
              style={{ height: 40 }}
            />
          </Box>

          {/* Title + Account */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography
              variant="h6"
              color="primary"
              fontWeight="bold"
              sx={{ display: { xs: "none", sm: "block" } }}
            >
              DOCUMENT MANAGEMENT SYSTEM
            </Typography>

            {!hideAccount && (
              <>
                <IconButton
                  onClick={(event) => setAnchorEl(event.currentTarget)}
                  color="inherit"
                >
                  <AccountCircle fontSize="large" />
                </IconButton>

                <Menu
                  anchorEl={anchorEl || undefined}
                  open={Boolean(anchorEl)}
                  onClose={() => setAnchorEl(null)}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                >
                  <MenuItem
                    onClick={() => {
                      setAnchorEl(null);
                      handleLogout();
                    }}
                  >
                    Logout
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              top: 0,
            },
          }}
        >
          <Box sx={{ pt: "64px" }}>{drawerContent}</Box>{" "}
        </Drawer>
      ) : (
        <Box
          sx={{
            width: drawerWidth,
            position: "fixed",
            top: 64,
            bottom: 0,
          }}
        >
          {drawerContent}
        </Box>
      )}

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          ml: isMobile ? 0 : `${drawerWidth}px`,
          pt: "64px",
          overflowY: "auto",
          overflowX: "hidden",
          backgroundImage: "url('/assets/bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
