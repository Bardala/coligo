import React from "react";
import { IconButton, Badge, Tooltip } from "@mui/material";
import { Mail } from "@mui/icons-material";

interface MailIconProps {
  count?: number;
  onClick?: () => void;
}

export const MailIcon: React.FC<MailIconProps> = ({ count = 3, onClick }) => {
  return (
    <Tooltip title="Messages">
      <IconButton
        color="inherit"
        onClick={onClick}
        sx={{
          p: 0,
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
          <Mail sx={{ fontSize: 26 }} />
        </Badge>
      </IconButton>
    </Tooltip>
  );
};
