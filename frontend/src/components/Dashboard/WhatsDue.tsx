import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { Assignment, Quiz } from "@mui/icons-material";

export const WhatsDue: React.FC = () => {
  const { t } = useTranslation();

  const dueItems = [
    {
      key: "quiz",
      icon: <Quiz />,
      type: "quiz",
    },
    {
      key: "assignment",
      icon: <Assignment />,
      type: "assignment",
    },
  ];

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        background: "white",
        height: "fit-content",
      }}
    >
      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography
            variant="h5"
            component="h3"
            sx={{
              fontWeight: "bold",
              color: "#222",
              fontSize: { xs: "1.25rem", md: "1.5rem" },
            }}
          >
            {t("dashboard.whatsDue.title")}
          </Typography>

          <Chip
            label={t("dashboard.whatsDue.viewAll")}
            variant="outlined"
            size="small"
            sx={{
              borderColor: "#00BFA6",
              color: "#00BFA6",
              fontWeight: "500",
            }}
          />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {dueItems.map((item) => (
            <Box
              key={item.key}
              sx={{
                p: 2,
                borderRadius: 2,
                border: "1px solid #e0e0e0",
                backgroundColor: "#fafafa",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 2,
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    backgroundColor: "#00BFA6",
                    borderRadius: 2,
                    p: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {React.cloneElement(item.icon, {
                    sx: {
                      color: "white",
                      fontSize: { xs: "1rem", md: "1.25rem" },
                    },
                  })}
                </Box>

                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "600",
                      color: "#222",
                      fontSize: { xs: "0.9rem", md: "1rem" },
                      mb: 0.5,
                    }}
                  >
                    {t(`dashboard.whatsDue.items.${item.key}.title`)}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#666",
                      fontSize: { xs: "0.75rem", md: "0.8rem" },
                      mb: 0.5,
                    }}
                  >
                    Course:{" "}
                    <Box
                      component="span"
                      sx={{ color: "#00BFA6", fontWeight: "500" }}
                    >
                      {t(`dashboard.whatsDue.items.${item.key}.course`)}
                    </Box>
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#666",
                      fontSize: { xs: "0.75rem", md: "0.8rem" },
                      mb: 0.5,
                    }}
                  >
                    Topic:{" "}
                    <Box
                      component="span"
                      sx={{ color: "#00BFA6", fontWeight: "500" }}
                    >
                      {t(`dashboard.whatsDue.items.${item.key}.topic`)}
                    </Box>
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#FF6B6B",
                      fontWeight: "500",
                      fontSize: { xs: "0.75rem", md: "0.8rem" },
                    }}
                  >
                    Due to: {t(`dashboard.whatsDue.items.${item.key}.dueDate`)}
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                fullWidth
                sx={{
                  backgroundColor: "#00BFA6",
                  borderRadius: 2,
                  py: 1,
                  fontWeight: "600",
                  textTransform: "none",
                  fontSize: "0.8rem",
                  "&:hover": {
                    backgroundColor: "#009e87",
                  },
                }}
              >
                {t(`dashboard.whatsDue.items.${item.key}.button`)}
              </Button>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};
