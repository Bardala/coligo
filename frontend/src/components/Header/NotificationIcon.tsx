import React from "react";
import { IconButton, Badge, Tooltip } from "@mui/material";
import { Notifications as NotificationsIcon } from "@mui/icons-material";

interface NotificationIconProps {
  count?: number;
  onClick?: () => void;
}

export const NotificationIcon: React.FC<NotificationIconProps> = ({
  count = 1,
  onClick,
}) => {
  return (
    <Tooltip title="Notifications">
      <IconButton
        color="inherit"
        onClick={onClick}
        sx={{
          color: "#00BFA6",
          width: 44,
          height: 44,
          backgroundColor: "transparent",
          "&:hover": {
            backgroundColor: "rgba(0, 191, 166, 0.08)",
          },
        }}
      >
        <Badge
          badgeContent={count}
          color="error"
          sx={{
            "& .MuiBadge-badge": {
              backgroundColor: "#1edbc1ff",
              color: "white",
              fontSize: "0.7rem",
              fontWeight: "bold",
              minWidth: 20,
              height: 20,
              top: 6,
              right: 6,
            },
          }}
        >
          <NotificationsIcon sx={{ fontSize: 26 }} />
        </Badge>
      </IconButton>
    </Tooltip>
  );
};
