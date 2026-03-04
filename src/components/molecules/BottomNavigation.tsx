"use client";

//#region import
import { useState, useEffect, useCallback } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ButtonBase from "@mui/material/ButtonBase";
import { Calendar, Gallery, Location, MessageText, Gift } from "iconsax-react";
import { motion } from "framer-motion";
import { generateSxStyle } from "@/theme/generateSxStyle";
//#endregion

interface INavItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

const NAV_ITEMS: INavItem[] = [
  { id: "countdown", label: "Date", icon: Calendar },
  { id: "gallery", label: "Gallery", icon: Gallery },
  { id: "location", label: "Location", icon: Location },
  { id: "wishes", label: "Wishes", icon: MessageText },
  { id: "gift", label: "Gift", icon: Gift },
];

export const BottomNavigation = () => {
  const [activeSection, setActiveSection] = useState("countdown");

  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY + window.innerHeight / 3;

    for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
      const element = document.getElementById(NAV_ITEMS[i].id);
      if (element && element.offsetTop <= scrollPosition) {
        setActiveSection(NAV_ITEMS[i].id);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
    >
    <Stack direction="row" sx={styles.wrapper}>
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        const IconComponent = item.icon;

        return (
          <ButtonBase
            key={item.id}
            sx={styles.navItem}
            onClick={() => handleNavigate(item.id)}
          >
            <Stack alignItems="center" spacing={0.5}>
              <IconComponent
                size={20}
                variant="Outline"
                color={isActive ? "#c09420" : "#8b8b8b"}
              />
              <Typography
                variant="body2"
                sx={{
                  ...styles.label,
                  color: isActive ? "primary.main" : "text.primary",
                  fontWeight: isActive ? 600 : 400,
                }}
              >
                {item.label}
              </Typography>
            </Stack>
          </ButtonBase>
        );
      })}
    </Stack>
    </motion.div>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    position: "fixed",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "100%",
    maxWidth: 600,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    borderTop: "1px solid",
    borderColor: "divider",
    zIndex: 1000,
    paddingY: 1,
    paddingX: 0.5,
  },
  navItem: {
    flex: 1,
    borderRadius: 1,
    paddingY: 0.5,
  },
  label: {
    fontSize: "10px",
    lineHeight: 1.2,
  },
});
//#endregion
