import React from "react";
import { IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import { Language as LanguageIcon } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const changeLang = (lng: "en" | "ar") => {
    i18n.changeLanguage(lng);
    document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
    handleClose();
  };

  return (
    <>
      <Tooltip title="Change Language">
        <IconButton
          color="inherit"
          onClick={handleClick}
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
          <LanguageIcon sx={{ fontSize: 26 }} />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            mt: 1,
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          },
        }}
      >
        <MenuItem
          onClick={() => changeLang("en")}
          selected={i18n.language === "en"}
          sx={{
            fontSize: "0.9rem",
            "&.Mui-selected": {
              backgroundColor: "rgba(0, 191, 166, 0.08)",
              color: "#00BFA6",
            },
          }}
        >
          English
        </MenuItem>
        <MenuItem
          onClick={() => changeLang("ar")}
          selected={i18n.language === "ar"}
          sx={{
            fontSize: "0.9rem",
            "&.Mui-selected": {
              backgroundColor: "rgba(0, 191, 166, 0.08)",
              color: "#00BFA6",
            },
          }}
        >
          العربية
        </MenuItem>
      </Menu>
    </>
  );
};
