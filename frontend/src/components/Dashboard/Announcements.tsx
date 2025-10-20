import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Divider,
  useTheme,
  useMediaQuery,
  Chip,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import {
  Person as PersonIcon,
  School as SchoolIcon,
  Event as EventIcon,
  Business as BusinessIcon,
} from "@mui/icons-material";
import { useAnnouncements } from "../../hooks";
import { Announcement } from "../../types";

// Map backend data to icon and color
const getAnnouncementConfig = (announcement: Announcement, index: number) => {
  const icons = [PersonIcon, SchoolIcon, BusinessIcon, EventIcon];
  const colors = ["#00BFA6", "#FF6B6B", "#4ECDC4", "#45B7D1"];

  const iconIndex = index % icons.length;
  const colorIndex = index % colors.length;

  return {
    icon: icons[iconIndex],
    color: colors[colorIndex],
  };
};

export const Announcements: React.FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { data: announcements, isLoading, error } = useAnnouncements();

  if (isLoading) {
    return (
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
          background: "white",
          height: "fit-content",
          mx: { xs: 1, sm: 0 },
        }}
      >
        <CardContent sx={{ p: { xs: 2, sm: 3 }, textAlign: "center" }}>
          <CircularProgress />
          <Typography variant="body2" sx={{ mt: 2, color: "#666" }}>
            {t("common.loading")}
          </Typography>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
          background: "white",
          height: "fit-content",
          mx: { xs: 1, sm: 0 },
        }}
      >
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Alert severity="error">
            {t("common.errorLoadingAnnouncements")}
          </Alert>
        </CardContent>
      </Card>
    );
  }

  if (!announcements || announcements.length === 0) {
    return (
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
          background: "white",
          height: "fit-content",
          mx: { xs: 1, sm: 0 },
        }}
      >
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography
            variant="h5"
            component="h3"
            sx={{
              fontWeight: "bold",
              color: "#222",
              fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" },
              lineHeight: 1.2,
              mb: 2,
            }}
          >
            {t("dashboard.announcements.title")}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#666", textAlign: "center" }}
          >
            {t("common.noAnnouncements")}
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        background: "white",
        height: "fit-content",
        mx: { xs: 1, sm: 0 },
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        {/* Header with "All" link */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: { xs: 2, md: 3 },
          }}
        >
          <Typography
            variant="h5"
            component="h3"
            sx={{
              fontWeight: "bold",
              color: "#222",
              fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" },
              lineHeight: 1.2,
            }}
          >
            {t("dashboard.announcements.title")}
          </Typography>
          <Chip
            label="All"
            variant="outlined"
            size="small"
            sx={{
              borderColor: "#ddd",
              color: "#666",
              fontWeight: "500",
              fontSize: { xs: "0.75rem", md: "0.8rem" },
              height: { xs: 24, md: 28 },
              cursor: "pointer",
              "&:hover": {
                borderColor: "#00BFA6",
                color: "#00BFA6",
              },
            }}
          />
        </Box>

        {/* Announcements List */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {announcements.slice(0, 4).map((announcement, index) => {
            const { icon: IconComponent, color } = getAnnouncementConfig(
              announcement,
              index,
            );

            return (
              <Box key={announcement.id}>
                {index > 0 && (
                  <Divider
                    sx={{
                      my: { xs: 2, md: 3 },
                      borderColor: "#f0f0f0",
                      borderBottomWidth: 1,
                    }}
                  />
                )}

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: { xs: 1.5, md: 3 },
                    alignItems: { xs: "flex-start", md: "flex-start" },
                    py: { xs: 1, md: 0 },
                  }}
                >
                  {/* User Info Section */}
                  <Box
                    sx={{
                      display: "flex",
                      gap: { xs: 1.5, md: 2 },
                      alignItems: "flex-start",
                      width: { xs: "100%", md: "35%" },
                      flexDirection: { xs: "row", md: "row" },
                    }}
                  >
                    <Avatar
                      sx={{
                        backgroundColor: color,
                        width: { xs: 40, sm: 44, md: 48 },
                        height: { xs: 40, sm: 44, md: 48 },
                        flexShrink: 0,
                        fontSize: { xs: "1rem", md: "1.25rem" },
                      }}
                    >
                      <IconComponent />
                    </Avatar>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: "bold",
                          color: "#333",
                          fontSize: { xs: "0.9rem", sm: "0.95rem", md: "1rem" },
                          mb: 0.5,
                          lineHeight: 1.3,
                          wordBreak: "break-word",
                        }}
                      >
                        {announcement.author}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: "#666",
                          fontWeight: "500",
                          fontSize: {
                            xs: "0.75rem",
                            sm: "0.8rem",
                            md: "0.85rem",
                          },
                          lineHeight: 1.4,
                        }}
                      >
                        {announcement.subject}
                      </Typography>
                    </Box>
                  </Box>

                  {!isMobile && (
                    <Divider
                      orientation="vertical"
                      flexItem
                      sx={{
                        borderColor: "#e0e0e0",
                        borderRightWidth: 1,
                        height: "auto",
                        alignSelf: "stretch",
                      }}
                    />
                  )}

                  {/* Message Body Section */}
                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                      width: { xs: "100%", md: "65%" },
                      pl: { xs: 0, md: 2 },
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#555",
                        lineHeight: 1.6,
                        fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.9rem" },
                        textAlign: "left",
                        wordBreak: "break-word",
                      }}
                    >
                      {announcement.message}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Show "Load More" if there are more announcements */}
        {announcements.length > 4 && (
          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Chip
              label={`+${announcements.length - 4} more`}
              variant="outlined"
              size="medium"
              sx={{
                borderColor: "#00BFA6",
                color: "#00BFA6",
                fontWeight: "500",
                "&:hover": {
                  backgroundColor: "#00BFA6",
                  color: "white",
                },
              }}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
};
