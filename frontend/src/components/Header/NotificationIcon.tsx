import React from "react";
import { IconButton, Badge, Tooltip } from "@mui/material";
import { Notifications as NotificationsIcon } from "@mui/icons-material";

interface NotificationIconProps {
  count?: number;
  onClick?: () => void;
}

export const NotificationIcon: React.FC<NotificationIconProps> = ({
  count = 3,
  onClick,
}) => {
  return (
    <Tooltip title="Notifications">
      <IconButton color="inherit" onClick={onClick}>
        <Badge badgeContent={count} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>
    </Tooltip>
  );
};
