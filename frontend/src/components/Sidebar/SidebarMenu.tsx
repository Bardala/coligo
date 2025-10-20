import React from "react";
import { List } from "@mui/material";
import { SidebarItem } from "./SidebarItem";

export interface MenuItem {
  text: string;
  icon: React.ReactElement;
  path: string;
}

interface SidebarMenuProps {
  items: MenuItem[];
  isMobile?: boolean;
  onItemClick?: () => void;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  items,
  isMobile = false,
  onItemClick,
}) => {
  return (
    <List
      sx={{
        p: 2,
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 0.5,
      }}
    >
      {items.map((item) => (
        <SidebarItem
          key={item.text}
          text={item.text}
          icon={item.icon}
          path={item.path}
          isMobile={isMobile}
          onItemClick={onItemClick}
        />
      ))}
    </List>
  );
};
