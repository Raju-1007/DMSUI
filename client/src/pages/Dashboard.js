import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  IconButton,
} from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useNavigate } from "react-router-dom";
import { getDashboardStats } from "../api";

const Dashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true);
      const res = await getDashboardStats();
      if (res?.success) setStats(res.data);
      setLoading(false);
    };
    loadStats();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  const cards = [
    { title: "Total Documents", value: stats.total, path: "/documents" },
    { title: "Pending Approvals", value: stats.pending, path: "/documents/pending" },
    { title: "Approved Documents", value: stats.approved, path: "/documents/approved" },
    { title: "Rejected Documents", value: stats.rejected, path: "/documents/rejected" },
  ];

  return (
    <Box className="p-6 overflow-hidden" sx={{ height: "calc(100vh - 64px)" }}>
      <Typography variant="h4" mb={4} sx={{color: "#013E7D"}}>
        Dashboard
      </Typography>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {cards.map((item) => (
          <Card
            key={item.title}
            onClick={() => navigate(item.path)}
            sx={{
              cursor: "pointer",
              borderRadius: 3,
              boxShadow: 3,
              transition: "all 0.3s",
              "&:hover": {
                boxShadow: 6,
                transform: "translateY(-2px)",
              },
            }}
          >
            <CardContent
              sx={{
                position: "relative",
                minHeight: 120,
              }}
            >
              <Typography variant="subtitle1" color="text.secondary" align="center" sx={{fontWeight: "bold"}}>
                {item.title}
              </Typography>

              <Typography
                variant="h4"
                align="center"
                sx={{ color: "#FF6801", fontWeight: "bold", mt: 1 , mb: 2 }}
              >
                {item.value}
              </Typography>

              {/* Bottom-right arrow button */}
              <IconButton
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(item.path);
                }}
                sx={{
                  position: "absolute",
                  bottom: 16,
                  right: 16,
                  width: 24,
                  height: 24,
                  backgroundColor: "#013E7D",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#012f5c",
                  },
                }}
              >
                <ArrowForwardIosIcon sx={{ fontSize: 13 }} />
              </IconButton>
            </CardContent>
          </Card>
        ))}
      </div>
    </Box>
  );
};

export default Dashboard;
