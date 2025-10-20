import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Grid,
} from "@mui/material";
import { useTranslation } from "react-i18next";

export const ExamsTime: React.FC = () => {
  const { t } = useTranslation();

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        background: "white",
        mb: 3,
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: 0 }}>
        <Grid container sx={{ height: { xs: "auto", md: 300 } }}>
          {/* Text Content - Left Side */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              sx={{
                p: { xs: 3, md: 4 },
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h4"
                component="h2"
                sx={{
                  fontWeight: "bold",
                  mb: 2,
                  fontSize: { xs: "1.75rem", md: "2rem" },
                  lineHeight: 1.2,
                  background:
                    "linear-gradient(180deg, #00BFA6 0%, #caf1ecff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t("dashboard.examsTime.title")}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "#555",
                  mb: 2,
                  fontSize: { xs: "0.9rem", md: "1rem" },
                  lineHeight: 1.6,
                }}
              >
                {t("dashboard.examsTime.subtitle")}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  fontStyle: "italic",
                  color: "#888",
                  mb: 3,
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                  borderLeft: "3px solid #00BFA6",
                  pl: 2,
                  py: 0.5,
                }}
              >
                {t("dashboard.examsTime.quote")}
              </Typography>

              {/* Updated Button - Left aligned with smaller width */}
              <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#00BFA6",
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                    marginBottom: 1,
                    fontWeight: 600,
                    textTransform: "none",
                    fontSize: "0.85rem",
                    minWidth: "140px",
                    boxShadow: "0 4px 12px rgba(0, 191, 166, 0.3)",
                    "&:hover": {
                      backgroundColor: "#009e87",
                      boxShadow: "0 6px 16px rgba(0, 191, 166, 0.4)",
                    },
                    alignSelf: "flex-start",
                  }}
                >
                  {t("dashboard.examsTime.button")}
                </Button>
              </Box>
            </Box>
          </Grid>

          {/* Illustration - Right Side - Full height and width */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                height: "100%",
                width: "100%",
                background: "linear-gradient(135deg, #00BFA6 0%, #00D3B8 100%)",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: { xs: 200, md: "auto" },
              }}
            >
              {/* Study Icons Container */}
              <Box
                sx={{
                  position: "relative",
                  width: "80%",
                  height: "80%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Main Book */}
                <Box
                  sx={{
                    width: 80,
                    height: 100,
                    backgroundColor: "white",
                    borderRadius: 2,
                    position: "relative",
                    opacity: 0.9,
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      left: -5,
                      top: 5,
                      width: 10,
                      height: 90,
                      backgroundColor: "rgba(255,255,255,0.6)",
                      borderRadius: "2px 0 0 2px",
                    },
                  }}
                />

                {/* Floating Elements */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 20,
                    left: 20,
                    width: 40,
                    height: 40,
                    backgroundColor: "white",
                    borderRadius: "50%",
                    opacity: 0.3,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 40,
                    right: 30,
                    width: 30,
                    height: 30,
                    backgroundColor: "white",
                    borderRadius: "50%",
                    opacity: 0.4,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 30,
                    left: 30,
                    width: 60,
                    height: 8,
                    backgroundColor: "white",
                    borderRadius: 4,
                    opacity: 0.5,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 50,
                    right: 40,
                    width: 50,
                    height: 6,
                    backgroundColor: "white",
                    borderRadius: 4,
                    opacity: 0.4,
                    transform: "rotate(45deg)",
                  }}
                />

                {/* Calculator */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 20,
                    right: 20,
                    width: 50,
                    height: 60,
                    backgroundColor: "white",
                    borderRadius: 1,
                    opacity: 0.8,
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 8,
                      left: 5,
                      right: 5,
                      height: 2,
                      backgroundColor: "rgba(0, 191, 166, 0.5)",
                      borderRadius: 1,
                    },
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      top: 15,
                      left: 5,
                      right: 5,
                      height: 2,
                      backgroundColor: "rgba(0, 191, 166, 0.3)",
                      borderRadius: 1,
                    },
                  }}
                />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};
