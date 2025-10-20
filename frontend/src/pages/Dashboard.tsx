import React, { useState } from "react";
import { Box, Container, Grid } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { logout } from "../store/authSlice";
import { Header } from "../components/Layout/Header";
import { MainContent } from "../components/Layout/MainContent";
import Sidebar from "../components/Sidebar/Sidebar";
import { ExamsTime } from "../components/Dashboard/ExamsTime";
import { Announcements } from "../components/Dashboard/Announcements";
import { WhatsDue } from "../components/Dashboard/WhatsDue";

const Dashboard: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const username = useSelector((state: any) => state.auth.username) || "Talia";

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar mobileOpen={mobileOpen} onMobileClose={handleDrawerToggle} />

      <Box
        sx={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}
      >
        <Header
          title={t("dashboard.title")}
          onMenuToggle={handleDrawerToggle}
          onLogout={handleLogout}
          showMenuButton={false}
          username={username}
        />

        <MainContent>
          <Container maxWidth="xl" sx={{ py: 3 }}>
            {/* Exams Time Card - Full Width */}
            <ExamsTime />

            {/* Main Content Grid */}
            <Grid container spacing={2}>
              {/* Announcements - Left Column (70% on desktop) */}
              <Grid size={{ xs: 12, md: 8 }}>
                <Announcements />
              </Grid>

              {/* What's Due - Right Column (30% on desktop) */}
              <Grid size={{ xs: 12, md: 4 }}>
                <WhatsDue />
              </Grid>
            </Grid>
          </Container>
        </MainContent>
      </Box>
    </Box>
  );
};

export default Dashboard;
