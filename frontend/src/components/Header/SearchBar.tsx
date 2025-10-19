import React from "react";
import { TextField, InputAdornment, Box, IconButton } from "@mui/material";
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

  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      {searchOpen ? (
        <TextField
          size="small"
          placeholder={t("header.searchbar.placeholder")}
          value={searchQuery}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton size="small" onClick={handleSearchToggle}>
                  <CloseIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            width: { xs: 150, sm: 200 },
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
            },
          }}
          autoFocus
        />
      ) : (
        <IconButton onClick={handleSearchToggle} color="inherit">
          <SearchIcon />
        </IconButton>
      )}
    </Box>
  );
};
