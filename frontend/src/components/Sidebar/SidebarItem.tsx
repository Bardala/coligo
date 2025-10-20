import React from "react";
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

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
    <ListItem
      disablePadding
      sx={{
        mb: 0.5,
        height: 80,
      }}
    >
      <ListItemButton
        onClick={handleClick}
        sx={{
          borderRadius: 2,
          height: "100%",
          backgroundColor: isActive ? "white" : "transparent",
          color: isActive ? "#00BFA6" : "rgba(255, 255, 255, 0.8)",
          "&:hover": {
            backgroundColor: "white",
            color: "#00BFA6",
            "& .MuiListItemIcon-root": {
              color: "#00BFA6",
            },
          },
          transition: "all 0.2s ease-in-out",
          padding: "12px 16px",
        }}
      >
        <ListItemIcon
          sx={{
            color: "inherit",
            minWidth: 48,
            fontSize: "1.5rem",
          }}
        >
          {icon}
        </ListItemIcon>
        <ListItemText
          primary={text}
          sx={{
            "& .MuiTypography-root": {
              fontWeight: isActive ? 600 : 500,
              fontSize: "1rem",
              lineHeight: 1.5,
            },
          }}
        />
      </ListItemButton>
    </ListItem>
  );
};
