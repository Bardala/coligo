import React from "react";
import { Typography, Box } from "@mui/material";

interface UserGreetingProps {
  username?: string;
}

export const UserGreeting: React.FC<UserGreetingProps> = ({
  username = "Talia",
}) => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Typography
        variant="body1"
        sx={{
          fontWeight: 800,
          fontSize: 24,
          color: "#6f6e6e",
          display: { xs: "none", sm: "block" },
        }}
      >
        Welcome {username},
      </Typography>
    </Box>
  );
};
