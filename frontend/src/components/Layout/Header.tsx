import React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  useTheme,
  useMediaQuery,
  Box,
} from "@mui/material";
import { Menu as MenuIcon, Logout as LogoutIcon } from "@mui/icons-material";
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
        boxShadow: 1,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", gap: 2 }}>
        {/* Left Section - Menu and Greeting */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {(showMenuButton || isMobile) && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={onMenuToggle}
            >
              <MenuIcon />
            </IconButton>
          )}

          {isMobile ? (
            // <Typography variant="h6" component="div">
            //   {title}
            // </Typography>
            <></>
          ) : (
            <UserGreeting username={username} />
          )}
        </Box>

        {/* Right Section - Icons and User Photo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 0.5, sm: 1, md: 2 },
          }}
        >
          <SearchBar onSearch={handleSearch} />

          <MailIcon count={5} onClick={handleMailClick} />

          <NotificationIcon count={3} onClick={handleNotificationClick} />

          <LanguageSwitcher />

          <UserPhoto onClick={handleUserPhotoClick} />

          <IconButton
            color="inherit"
            onClick={onLogout}
            sx={{ ml: 1 }}
            title="Logout"
          >
            <LogoutIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
