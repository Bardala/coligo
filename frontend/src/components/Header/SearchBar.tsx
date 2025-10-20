import React from "react";
import {
  TextField,
  InputAdornment,
  Box,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Search as SearchIcon, Close as CloseIcon } from "@mui/icons-material";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface SearchBarProps {
  onSearch?: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleSearchToggle = () => {
    setSearchOpen(!searchOpen);
    if (searchOpen) {
      setSearchQuery("");
      onSearch?.("");
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearchQuery(query);
    onSearch?.(query);
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      handleSearchToggle();
    }
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      {searchOpen || !isMobile ? (
        <TextField
          size="small"
          placeholder="Search"
          value={searchQuery}
          onChange={handleSearchChange}
          onKeyDown={handleKeyPress}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#666", fontSize: 22 }} />
              </InputAdornment>
            ),
            endAdornment: isMobile && (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={handleSearchToggle}
                  sx={{ color: "#666", width: 32, height: 32 }}
                >
                  <CloseIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </InputAdornment>
            ),
            sx: {
              fontSize: "0.9rem",
              borderRadius: 8,
              backgroundColor: "#F5F7FA",
              height: 44,
              "&:hover": {
                backgroundColor: "#EDF2F7",
              },
              "&.Mui-focused": {
                backgroundColor: "white",
                boxShadow: "0 0 0 2px rgba(0, 191, 166, 0.2)",
              },
              "& fieldset": {
                border: "1px solid #EEE",
              },
              "&:hover fieldset": {
                border: "1px solid #DDD !important",
              },
              "&.Mui-focused fieldset": {
                border: "1px solid #00BFA6 !important",
              },
            },
          }}
          sx={{
            width: { xs: 150, sm: 220, md: 250 },
            transition: "all 0.2s ease-in-out",
          }}
          autoFocus={isMobile}
        />
      ) : (
        <IconButton
          onClick={handleSearchToggle}
          color="inherit"
          sx={{
            color: "#666",
            width: 44,
            height: 44,
            backgroundColor: "transparent",
            "&:hover": {
              backgroundColor: "rgba(0, 191, 166, 0.04)",
            },
          }}
        >
          <SearchIcon sx={{ fontSize: 24 }} />
        </IconButton>
      )}
    </Box>
  );
};
