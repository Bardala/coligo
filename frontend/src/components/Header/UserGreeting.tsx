import React from "react";
import { Typography, Box } from "@mui/material";
import { useTranslation } from "react-i18next";

interface UserGreetingProps {
  username?: string;
}

export const UserGreeting: React.FC<UserGreetingProps> = ({
  username = "Talia",
}) => {
  const { t } = useTranslation();

  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <Typography
        variant="h5"
        component="h1"
        sx={{
          fontWeight: "bold",
          fontSize: { xs: "1.1rem", sm: "1.35rem", md: "1.5rem" },
          color: "#222",
          lineHeight: 1.2,
          fontFamily: "'Inter', 'Roboto', 'Open Sans', sans-serif",
        }}
      >
        {t("header.userGreeting.greeting")} {username},
      </Typography>
    </Box>
  );
};
