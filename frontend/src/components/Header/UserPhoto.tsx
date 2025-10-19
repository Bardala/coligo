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
      <IconButton onClick={onClick} sx={{ p: 0 }}>
        {src ? (
          <Avatar src={src} alt={alt} sx={{ width: 32, height: 32 }} />
        ) : (
          <Avatar
            sx={{
              width: 32,
              height: 32,
              bgcolor: "primary.main",
            }}
          >
            <PersonIcon sx={{ fontSize: 18 }} />
          </Avatar>
        )}
      </IconButton>
    </Tooltip>
  );
};
