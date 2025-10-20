import React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  useTheme,
  useMediaQuery,
  Box,
} from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { UserGreeting } from "../Header/UserGreeting";
import { SearchBar } from "../Header/SearchBar";
import { MailIcon } from "../Header/MailIcon";
import { NotificationIcon } from "../Header/NotificationIcon";
import { UserPhoto } from "../Header/UserPhoto";

interface HeaderProps {
  title: string;
  onMenuToggle: () => void;
  onLogout: () => void;
  showMenuButton?: boolean;
  username?: string;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  onMenuToggle,
  onLogout,
  showMenuButton = false,
  username = "Talia",
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleMailClick = () => {
    console.log("Mail icon clicked");
  };

  const handleNotificationClick = () => {
    console.log("Notification icon clicked");
  };

  const handleUserPhotoClick = () => {
    console.log("User photo clicked");
  };

  const handleSearch = (query: string) => {
    console.log("Search query:", query);
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { md: `calc(100% - 280px)` },
        ml: { md: `280px` },
        backgroundColor: "white",
        color: "text.primary",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        borderBottom: "1px solid #f0f0f0",
        height: 70,
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          gap: 2,
          minHeight: "70px !important",
          px: { xs: 2, md: 3 },
        }}
      >
        {/* Left Section - Menu and Greeting */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {(showMenuButton || isMobile) && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={onMenuToggle}
              sx={{
                color: "#666",
                width: 44,
                height: 44,
                "&:hover": {
                  backgroundColor: "rgba(0, 191, 166, 0.04)",
                },
              }}
            >
              <MenuIcon sx={{ fontSize: 24 }} />
            </IconButton>
          )}

          {!isMobile && <UserGreeting username={username} />}
        </Box>

        {/* Right Section - Icons and User Photo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 2, md: 3 },
          }}
        >
          <SearchBar onSearch={handleSearch} />

          <LanguageSwitcher />

          <NotificationIcon count={1} onClick={handleNotificationClick} />

          <MailIcon count={3} onClick={handleMailClick} />

          <UserPhoto onClick={handleUserPhotoClick} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
