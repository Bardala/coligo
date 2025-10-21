import React from "react";
import { Avatar, IconButton, Tooltip } from "@mui/material";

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
        <Avatar
          src="/userProfileImage.jpg"
          alt={alt}
          sx={{
            width: 44,
            height: 44,
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
            border: "2px solid white",
          }}
        />
      </IconButton>
    </Tooltip>
  );
};
