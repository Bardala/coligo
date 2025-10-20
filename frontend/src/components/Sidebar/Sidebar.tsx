import React from "react";
import { Drawer, Box } from "@mui/material";
import { useTheme, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";
import {
  Dashboard as DashboardIcon,
  Schedule as ScheduleIcon,
  Book as BookIcon,
  Grade as GradeIcon,
  TrendingUp as PerformanceIcon,
  Announcement as AnnouncementIcon,
} from "@mui/icons-material";
import { ROUTES } from "../../routes/paths";
import { Logo } from "./Logo";
import { SidebarMenu, MenuItem } from "./SidebarMenu";

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen,
  onMobileClose,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { t } = useTranslation();

  const menuItems: MenuItem[] = [
    {
      text: t("sidebar.dashboard"),
      icon: <DashboardIcon />,
      path: ROUTES.DASHBOARD,
    },
    {
      text: t("sidebar.schedule"),
      icon: <ScheduleIcon />,
      path: "/dashboard/schedule",
    },
    {
      text: t("sidebar.courses"),
      icon: <BookIcon />,
      path: "/dashboard/courses",
    },
    {
      text: t("sidebar.gradebook"),
      icon: <GradeIcon />,
      path: "/dashboard/gradebook",
    },
    {
      text: t("sidebar.performance"),
      icon: <PerformanceIcon />,
      path: "/dashboard/performance",
    },
    {
      text: t("sidebar.announcements"),
      icon: <AnnouncementIcon />,
      path: ROUTES.ANNOUNCEMENTS,
    },
  ];

  const drawerContent = (
    <Box
      sx={{
        width: 280,
        height: "100%",
        background: "linear-gradient(180deg, #00BFA6 0%, #b6fff5ff 100%)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Logo onClick={isMobile ? onMobileClose : undefined} />
      <SidebarMenu
        items={menuItems}
        isMobile={isMobile}
        onItemClick={onMobileClose}
      />
    </Box>
  );

  const commonDrawerProps = {
    sx: {
      "& .MuiDrawer-paper": {
        boxSizing: "border-box",
        width: 280,
        border: "none",
        overflow: "hidden",
        position: "fixed", // Make it fixed for static behavior
        height: "100vh",
      },
    },
  };

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          ...commonDrawerProps.sx,
          "& .MuiDrawer-paper": {
            ...commonDrawerProps.sx["& .MuiDrawer-paper"],
            position: "fixed",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: "none", md: "block" },
        ...commonDrawerProps.sx,
        "& .MuiDrawer-paper": {
          ...commonDrawerProps.sx["& .MuiDrawer-paper"],
          position: "fixed",
          left: 0,
          top: 0,
        },
      }}
      open
    >
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar;
