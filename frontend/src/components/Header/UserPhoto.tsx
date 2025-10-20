import React from "react";
import { Avatar, IconButton, Tooltip } from "@mui/material";
import { Person as PersonIcon } from "@mui/icons-material";

interface UserPhotoProps {
  src?: string;
  alt?: string;
  onClick?: () => void;
}

export const UserPhoto: React.FC<UserPhotoProps> = ({
  src,
  alt = "User",
  onClick,
}) => {
  return (
    <Tooltip title="Profile">
      <IconButton
        onClick={onClick}
        sx={{
          p: 0,
          width: 44,
          height: 44,
          "&:hover": {
            transform: "scale(1.05)",
            transition: "transform 0.2s ease-in-out",
          },
        }}
      >
        {src ? (
          <Avatar
            src={src}
            alt={alt}
            sx={{
              width: 44,
              height: 44,
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
              border: "2px solid white",
            }}
          />
        ) : (
          <Avatar
            sx={{
              width: 44,
              height: 44,
              bgcolor: "#00BFA6",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
              border: "2px solid white",
            }}
          >
            <PersonIcon sx={{ fontSize: 24 }} />
          </Avatar>
        )}
      </IconButton>
    </Tooltip>
  );
};
