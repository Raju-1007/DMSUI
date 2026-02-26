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
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DescriptionIcon from "@mui/icons-material/Description";
import LogoutIcon from "@mui/icons-material/Logout";
import useSnackbar from "../components/useSnackbar";
import { logoutUser } from "../api";
import useAuthStore from "../store/useAuthStore";

const drawerWidth = 250;

/* Helper: Avatar initials */
const getInitials = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

const MainLayout = () => {
  const user = useAuthStore((s) => s.user);
  const userRole = user?.role;

  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const { showSnackbar } = useSnackbar();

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
      if (res?.success) {
        showSnackbar(res.message, "success");
        navigate("/login");
      } else {
        showSnackbar(res.message || "Logout failed", "error");
      }
    } catch {
      showSnackbar("Logout failed", "error");
    }
  };

  /* Sidebar Content */
  const drawerContent = (
    <Box
      sx={{
        width: drawerWidth,
        bgcolor: "#013E7D",
        color: "#fff",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Navigation */}
      <List sx={{ flexGrow: 1 }}>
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
                  ? "4px solid #FF6801"
                  : "4px solid transparent",
                "&:hover": {
                  bgcolor: isActive ? "primary.dark" : "primary.light",
                },
                color: "#fff",
                borderRadius: "0 8px 8px 0",
              }}
            >
              <ListItemIcon sx={{ color: "#fff" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>

      {/* Logout Bottom */}
      <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.2)" }}>
        <List>
          <ListItemButton
            onClick={handleLogout}
            sx={{
              color: "#fff",
              "&:hover": { bgcolor: "primary.dark" },
            }}
          >
            <ListItemIcon sx={{ color: "#fff" }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </List>
      </Box>
    </Box>
  );

  const hideAccount =
    location.pathname === "/login" ||
    location.pathname === "/register";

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
            {isMobile && (
              <IconButton onClick={handleDrawerToggle}>
                <MenuIcon />
              </IconButton>
            )}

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
              color="#013E7D"
              fontWeight="bold"
              sx={{ display: { xs: "none", sm: "block" } }}
            >
              DOCUMENT MANAGEMENT SYSTEM
            </Typography>

            {!hideAccount && (
              <>
                <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      bgcolor: "#e0e0e0",
                      color: "#013E7D",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                    }}
                  >
                    {getInitials(user?.name || "U")}
                  </Box>
                </IconButton>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={() => setAnchorEl(null)}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                >
                  <Box px={2} py={1}>
                    <Typography fontWeight="bold">
                      {user?.name || "User"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Role: {user?.role}
                    </Typography>
                  </Box>
                  <Divider />
                </Menu>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              top: 0,
            },
          }}
        >
          <Box sx={{ pt: "64px" }}>{drawerContent}</Box>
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
          backgroundImage: "url('/assets/bg.jpg')",
          backgroundSize: "cover",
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
