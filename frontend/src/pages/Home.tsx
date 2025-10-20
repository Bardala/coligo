// pages/Home.tsx
import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Paper,
  useTheme,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../store/authSlice";
import { LanguageSwitcher } from "../components/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { ROUTES } from "../routes";

const Home: React.FC = () => {
  const dispatch = useDispatch();
  const nav = useNavigate();
  const { t } = useTranslation();
  const theme = useTheme();
  const isLoggedIn = useSelector((state: any) => state.auth.isLoggedIn);

  const handleLogin = () => {
    dispatch(login());
    nav(ROUTES.DASHBOARD, { replace: true });
  };

  const handleGoToDashboard = () => {
    nav(ROUTES.DASHBOARD, { replace: true });
  };

  // If user is already logged in, show a different message
  if (isLoggedIn) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #00BFA6 0%, #00D3B8 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 2,
        }}
      >
        <Container maxWidth="sm">
          <Paper
            elevation={8}
            sx={{
              p: 4,
              textAlign: "center",
              borderRadius: 3,
              background: "white",
              boxShadow: "0 8px 32px rgba(0, 191, 166, 0.2)",
            }}
          >
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: "bold",
                color: "#00BFA6",
                mb: 2,
                fontFamily: "'Inter', 'Roboto', sans-serif",
              }}
            >
              Coligo
            </Typography>

            <Typography
              variant="h5"
              sx={{ mb: 3, color: "#555", fontWeight: 500 }}
            >
              {t("home.welcomeBack")}
            </Typography>

            <Typography
              variant="body1"
              sx={{ mb: 4, color: "#666", lineHeight: 1.6 }}
            >
              {t("home.alreadyLoggedIn")}
            </Typography>

            <Button
              variant="contained"
              size="large"
              onClick={handleGoToDashboard}
              sx={{
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                borderRadius: 2,
                mb: 2,
                backgroundColor: "#00BFA6",
                fontWeight: "600",
                textTransform: "none",
                boxShadow: "0 4px 12px rgba(0, 191, 166, 0.3)",
                "&:hover": {
                  backgroundColor: "#009e87",
                  boxShadow: "0 6px 16px rgba(0, 191, 166, 0.4)",
                },
              }}
            >
              {t("home.goToDashboard")}
            </Button>

            <Box sx={{ mt: 3 }}>
              <LanguageSwitcher />
            </Box>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #00BFA6 0%, #00D3B8 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={8}
          sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 3,
            background: "white",
            boxShadow: "0 8px 32px rgba(0, 191, 166, 0.2)",
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: "bold",
              color: "#00BFA6",
              mb: 2,
              fontFamily: "'Inter', 'Roboto', sans-serif",
            }}
          >
            Coligo
          </Typography>

          <Typography
            variant="h5"
            sx={{ mb: 3, color: "#555", fontWeight: 500 }}
          >
            {t("home.welcome")}
          </Typography>

          <Typography
            variant="body1"
            sx={{ mb: 4, color: "#666", lineHeight: 1.6 }}
          >
            {t("home.description")}
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={handleLogin}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: "1.1rem",
              borderRadius: 2,
              mb: 2,
              backgroundColor: "#00BFA6",
              fontWeight: "600",
              textTransform: "none",
              boxShadow: "0 4px 12px rgba(0, 191, 166, 0.3)",
              "&:hover": {
                backgroundColor: "#009e87",
                boxShadow: "0 6px 16px rgba(0, 191, 166, 0.4)",
              },
            }}
          >
            {t("home.login")}
          </Button>

          <Typography
            variant="body2"
            sx={{
              color: "#888",
              mb: 3,
              fontStyle: "italic",
            }}
          >
            {t("home.noCredentials")}
          </Typography>

          <Box sx={{ mt: 3 }}>
            <LanguageSwitcher />
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Home;
