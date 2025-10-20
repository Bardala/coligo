import React from "react";
import { Box, Toolbar } from "@mui/material";
import { useTheme } from "@mui/material/styles";

interface MainContentProps {
  children: React.ReactNode;
  withToolbar?: boolean;
}

export const MainContent: React.FC<MainContentProps> = ({
  children,
  withToolbar = true,
}) => {
  const theme = useTheme();

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        p: 3,
        width: { md: `calc(100% - 280px)` },
        marginLeft: { md: "280px" }, // Account for sidebar width
        minHeight: "100vh",
        backgroundColor: theme.palette.background.default,
        overflow: "auto", // Allow scrolling only in main content
      }}
    >
      {withToolbar && <Toolbar />}
      {children}
    </Box>
  );
};
