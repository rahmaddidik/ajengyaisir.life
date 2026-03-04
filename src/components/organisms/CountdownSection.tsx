"use client";

//#region import
import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Calendar, CalendarAdd, Google, Apple } from "iconsax-react";
import { motion } from "framer-motion";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { CountdownBox } from "@/components/molecules/CountdownBox";
import { useCountdown } from "@/hooks/useCountdown";
import { AnimateOnScroll } from "@/components/atoms/AnimateOnScroll";
import { WEDDING_DATE, EVENT_DETAILS } from "@/constants/weddingData";
import { generateICS, openInCalendar } from "@/utils/generateICS";
//#endregion

export const CountdownSection = () => {
  const { days, hours, minutes, seconds } = useCountdown(WEDDING_DATE);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleGoogleCalendar = () => {
    const startDate = WEDDING_DATE.toISOString().replace(/-|:|\.\d+/g, "");
    const endDate = new Date(WEDDING_DATE.getTime() + 4 * 60 * 60 * 1000)
      .toISOString()
      .replace(/-|:|\.\d+/g, "");
    
    const title = encodeURIComponent("Pernikahan Ajeng & Yaisir");
    const details = encodeURIComponent(
      "Akad Nikah: 08.00 WIB\nResepsi: 10.00 WIB\n\nRumah Bapak Budi Santoso\nDK. Pesetran, Pringtutul RT002 RW003 Kec. Rowokele, Kab. Kebumen"
    );
    const location = encodeURIComponent(
      "DK. Pesetran, Pringtutul RT002 RW003 Kec. Rowokele, Kab. Kebumen"
    );

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}`;
    
    window.open(googleCalendarUrl, "_blank");
    handleCloseMenu();
  };

  const handleOpenNativeCalendar = () => {
    const endDate = new Date(WEDDING_DATE.getTime() + 4 * 60 * 60 * 1000);
    
    const icsContent = generateICS(
      "Pernikahan Ajeng & Yaisir",
      "Akad Nikah: 08.00 WIB\nResepsi: 10.00 WIB\n\nRumah Bapak Budi Santoso\nDK. Pesetran, Pringtutul RT002 RW003 Kec. Rowokele, Kab. Kebumen",
      "DK. Pesetran, Pringtutul RT002 RW003 Kec. Rowokele, Kab. Kebumen",
      WEDDING_DATE,
      endDate
    );
    
    openInCalendar(icsContent);
    handleCloseMenu();
  };

  return (
    <Box id="countdown" sx={styles.wrapper}>
      <Stack alignItems="center" spacing={10} sx={styles.content}>
        <AnimateOnScroll animation="fadeUp">
          <Stack alignItems="center" spacing={2} width="100%">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Calendar size={32} color="#c09420" variant="Outline" />
            </motion.div>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="subtitle1" color="textSecondary">
                SAVE
              </Typography>
              <Typography variant="h1">The</Typography>
              <Typography variant="subtitle1" color="textSecondary">
                DATE
              </Typography>
            </Stack>
          </Stack>
        </AnimateOnScroll>

        <AnimateOnScroll animation="scaleIn" delay={0.2}>
          <Stack direction="row" spacing={1} alignItems="center" justifyContent="center" width="100%">
            <CountdownBox value={days} label="hari" />
            <CountdownBox value={hours} label="jam" />
            <CountdownBox value={minutes} label="menit" />
            <CountdownBox value={seconds} label="detik" />
          </Stack>
        </AnimateOnScroll>

        <AnimateOnScroll animation="fadeUp" delay={0.3} style={{ width: "100%" }}>
        <Stack direction="row" spacing={3.5} alignItems="center" justifyContent="center">
          <Stack alignItems="center" justifyContent="space-between" height="100%">
            <Typography variant="subtitle1" color="textSecondary">
              {EVENT_DETAILS.day}
            </Typography>
            <Typography variant="h2">
              {EVENT_DETAILS.date}
            </Typography>
            <Typography variant="subtitle1" color="textSecondary" noWrap>
              {EVENT_DETAILS.month}, {EVENT_DETAILS.year}
            </Typography>
          </Stack>

          <Stack spacing={2} sx={styles.eventsColumn}>
            {EVENT_DETAILS.events.map((event) => (
              <Stack key={event.name} spacing={0.5}>
                <Typography variant="subtitle1" color="textSecondary">
                  {event.name}
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={styles.eventTime}>
                  {event.time}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>
        </AnimateOnScroll>

        <AnimateOnScroll animation="slideUp" delay={0.4}>
        <Button
          variant="contained"
          color="accent"
          sx={styles.accentButton}
          startIcon={<CalendarAdd variant="Outline" size={20} color="currentColor" />}
          onClick={handleOpenMenu}
        >
          Add to Calendar
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={menuOpen}
          onClose={handleCloseMenu}
          anchorOrigin={{
            vertical: "top",
            horizontal: "center",
          }}
          transformOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
        >
          <MenuItem onClick={handleGoogleCalendar}>
            <ListItemIcon>
              <Google size={20} variant="Outline" color="#4285F4" />
            </ListItemIcon>
            <ListItemText>Google Calendar</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleOpenNativeCalendar}>
            <ListItemIcon>
              <Apple size={20} variant="Outline" color="#000000" />
            </ListItemIcon>
            <ListItemText>Apple Calendar</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleOpenNativeCalendar}>
            <ListItemIcon>
              <Calendar size={20} variant="Outline" color="#5a5a5a" />
            </ListItemIcon>
            <ListItemText>Other Calendar Apps</ListItemText>
          </MenuItem>
        </Menu>
        </AnimateOnScroll>
      </Stack>
    </Box>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    background: "linear-gradient(to bottom, #ffffff, #f5f1ed)",
    padding: "48px 24px",
    width: "100%",
  },
  content: {
    flex: "1 0 0",
    minWidth: 0,
  },
  eventsColumn: {
    width: 'max-content',
  },
  eventTime: {
    fontWeight: 300,
  },
  accentButton: {
    borderRadius: 0,
  },
});
//#endregion
