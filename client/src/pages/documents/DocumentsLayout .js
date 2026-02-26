import { Tabs, Tab, Box } from "@mui/material";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

export default function DocumentsLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const value = location.pathname.includes("pending")
    ? 0
    : location.pathname.includes("approved")
    ? 1
    : location.pathname.includes("rejected")
    ? 2
    : 0;

  return (
    <Box p={2}>
      <Tabs
        value={value}
        onChange={(_, v) =>
          navigate(
            v === 0 ? "pending" : v === 1 ? "approved" : "rejected"
          )
        }
      >
        <Tab label="Pending Approvals" />
        <Tab label="Approved Documents" />
        <Tab label="Rejected Documents" />
      </Tabs>

      <Box mt={2}>
        <Outlet />
      </Box>
    </Box>
  );
}
