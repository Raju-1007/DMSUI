import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Menu,
  MenuItem,
  Box,
  Avatar,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { logoutUser } from "../api";
import useSnackbar from "../components/useSnackbar";
import useAuthStore from "../store/useAuthStore";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const user = useAuthStore((s) => s.user);
  console.log('user', user)
  const { showSnackbar } = useSnackbar();

  const [anchorEl, setAnchorEl] = useState(null);

  const hideAccount =
    location.pathname === "/login" || location.pathname === "/register";

  const handleLogout = async () => {
    setAnchorEl(null);
    const res = await logoutUser();
    if (res.success) {
      showSnackbar(res.message, "success");
      navigate("/login", { replace: true });
    } else {
      showSnackbar(res.message, "error");
    }
  };

  // Initials from role → District Administrator → DA
  const roleInitials =
    user?.role
      ?.split(" ")
      .map((r) => r[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <AppBar position="fixed" color="inherit" elevation={2}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Logo */}
        <Box display="flex" alignItems="center">
          <img
            src={isMobile ? "/favicon.png" : "/assets/logo.png"}
            alt="Logo"
            style={{ height: isMobile ? 30 : 40 }}
          />
        </Box>

        {/* Title */}
        <Typography
          variant={isMobile ? "body1" : "h6"}
          color="primary"
          fontWeight={700}
        >
          DOCUMENT MANAGEMENT SYSTEM
        </Typography>

        {/* User Info */}
        {!hideAccount && user && (
          <Box
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              cursor: "pointer",
            }}
          >
            {!isMobile && (
              <Box textAlign="right">
                <Typography variant="body2" fontWeight={600}>
                  {user.role}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user.districtName} • {user.mandalName} • {user.schoolName}
                </Typography>
              </Box>
            )}

            <Avatar
              sx={{
                bgcolor: theme.palette.primary.main,
                width: 38,
                height: 38,
                fontWeight: 600,
              }}
            >
              {roleInitials}
            </Avatar>
          </Box>
        )}

        {/* Dropdown Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <Box px={2} py={1}>
            <Typography fontWeight={600}>{user?.role}</Typography>
            <Typography variant="caption" color="text.secondary">
              {user?.districtName}
            </Typography>
          </Box>

          <Divider />

          <MenuItem disabled>
            Mandal: {user?.mandalName}
          </MenuItem>
          <MenuItem disabled>
            School: {user?.schoolName}
          </MenuItem>

          <Divider />

          <MenuItem
            onClick={handleLogout}
            sx={{ color: "error.main", fontWeight: 500 }}
          >
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
