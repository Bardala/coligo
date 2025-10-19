import React from "react";
import { IconButton, Badge, Tooltip } from "@mui/material";
import { Mail } from "@mui/icons-material";

interface MailIconProps {
  count?: number;
  onClick?: () => void;
}

export const MailIcon: React.FC<MailIconProps> = ({ count = 5, onClick }) => {
  return (
    <Tooltip title="Messages">
      <IconButton color="inherit" onClick={onClick}>
        <Badge badgeContent={count} color="error">
          <Mail />
        </Badge>
      </IconButton>
    </Tooltip>
  );
};
