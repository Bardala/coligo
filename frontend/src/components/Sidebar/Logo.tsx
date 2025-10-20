import React from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../routes/paths";

interface LogoProps {
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ onClick }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(ROUTES.DASHBOARD);
    if (onClick) {
      onClick();
    }
  };

  return (
    <Box
      sx={{
        p: 3,
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        textAlign: "center",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        sx={{
          fontWeight: "bold",
          color: "white",
          cursor: "pointer",
          textShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          "&:hover": {
            opacity: 0.9,
          },
        }}
        onClick={handleClick}
      >
        Coligo
      </Typography>
    </Box>
  );
};
