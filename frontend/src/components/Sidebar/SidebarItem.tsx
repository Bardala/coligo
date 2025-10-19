import React from "react";
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "@mui/material/styles";

interface SidebarItemProps {
  text: string;
  icon: React.ReactElement;
  path: string;
  isMobile?: boolean;
  onItemClick?: () => void;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
  text,
  icon,
  path,
  isMobile = false,
  onItemClick,
}) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = location.pathname === path;

  const handleClick = () => {
    navigate(path);
    if (isMobile && onItemClick) {
      onItemClick();
    }
  };

  return (
    <ListItem disablePadding sx={{ mb: 1 }}>
      <ListItemButton
        onClick={handleClick}
        sx={{
          borderRadius: 2,
          backgroundColor: isActive
            ? theme.palette.primary.main
            : "transparent",
          color: isActive ? "white" : theme.palette.text.primary,
          "&:hover": {
            backgroundColor: isActive
              ? theme.palette.primary.dark
              : theme.palette.action.hover,
            color: "white",
          },
          transition: "all 0.2s ease-in-out",
        }}
      >
        <ListItemIcon
          sx={{
            color: "inherit",
            minWidth: 40,
          }}
        >
          {icon}
        </ListItemIcon>
        <ListItemText
          primary={text}
          sx={{
            "& .MuiTypography-root": {
              fontWeight: isActive ? 600 : 400,
            },
          }}
        />
      </ListItemButton>
    </ListItem>
  );
};
