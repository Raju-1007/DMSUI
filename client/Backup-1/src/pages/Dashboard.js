import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

const stats = [
  { title: "Total Documents", value: 217 },
  { title: "Pending Approvals", value: 18 },
  { title: "Approved Documents", value: 58 },
  { title: "Rejected Documents", value: 12 },
];

const Dashboard = () => {
  return (
    <Box 
      className="p-6 overflow-hidden"
      sx={{
        height: "calc(100vh - 64px)",
      }}
    >
      {/* Page Title */}
      <Typography variant="h4" fontWeight="bold" mb={4}>
        Dashboard
      </Typography>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {stats.map((item) => (
          <Card
            key={item.title}
            className="shadow-lg rounded-xl hover:shadow-xl transition"
          >
            <CardContent>
              <Typography variant="subtitle1" color="text.secondary">
                {item.title}
              </Typography>

              <Typography
                variant="h4"
                className="text-orange-500 font-bold mt-2"
              >
                {item.value}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </Box>
  );
};

export default Dashboard;
