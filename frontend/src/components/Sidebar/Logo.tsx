import React from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import { ROUTES } from "../../routes/paths";

interface LogoProps {
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ onClick }) => {
  const theme = useTheme();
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
        borderBottom: `1px solid ${theme.palette.divider}`,
        textAlign: "center",
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        sx={{
          fontWeight: "bold",
          color: theme.palette.primary.main,
          cursor: "pointer",
        }}
        onClick={handleClick}
      >
        Coligo
      </Typography>
    </Box>
  );
};
