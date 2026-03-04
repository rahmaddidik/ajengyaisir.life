"use client";

//#region import
import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Image from "next/image";
import { Sms, ArrowDown } from "iconsax-react";
import { motion } from "framer-motion";
import { generateSxStyle } from "@/theme/generateSxStyle";
//#endregion

interface IHeroSectionProps {
  guestName?: string;
  isOpen: boolean;
  onOpenInvitation: () => void;
  scrollTargetId?: string;
}

export const HeroSection = ({
  guestName = "Tamu Undangan",
  isOpen,
  onOpenInvitation,
  scrollTargetId = "invitation-content",
}: IHeroSectionProps) => {
  const [displayedName, setDisplayedName] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isOpen) {
      return;
    }

    if (isPaused) {
      return;
    }

    const typingSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting && currentIndex < guestName.length) {
        setDisplayedName(guestName.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      } else if (!isDeleting && currentIndex === guestName.length) {
        setIsPaused(true);
        setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, 1500);
      } else if (isDeleting && currentIndex > 0) {
        setDisplayedName(guestName.substring(0, currentIndex - 1));
        setCurrentIndex(currentIndex - 1);
      } else if (isDeleting && currentIndex === 0) {
        setIsPaused(true);
        setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(false);
        }, 2000);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentIndex, isDeleting, guestName, isOpen, isPaused]);

  const handleOpen = () => {
    onOpenInvitation();
  };

  const handleScrollDown = () => {
    const el = document.getElementById(scrollTargetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Stack alignItems="center" justifyContent="center" sx={styles.wrapper}>
      <Box
        component={motion.div}
        sx={styles.flowerTopLeft}
        initial={{ x: -300, y: -300, opacity: 0 }}
        animate={
          isOpen
            ? {
                x: 0,
                y: 0,
                opacity: 1,
                rotate: [0, -2, 2, -2, 0],
                scale: [1, 1.02, 1, 1.02, 1],
              }
            : { x: -300, y: -300, opacity: 0 }
        }
        transition={{
          x: { duration: 0.8, ease: "easeOut" },
          y: { duration: 0.8, ease: "easeOut" },
          opacity: { duration: 0.6 },
          rotate: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          },
          scale: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          },
        }}
      >
        <Image src="/assets/flower-top-left.png" alt="" width={233} height={217} priority />
      </Box>
      <Box
        component={motion.div}
        sx={styles.flowerMiddleRight}
        initial={{ x: 300, opacity: 0 }}
        animate={
          isOpen
            ? {
                x: 0,
                opacity: 1,
                rotate: [0, 3, -3, 3, 0],
                scale: [1, 1.03, 1, 1.03, 1],
              }
            : { x: 300, opacity: 0 }
        }
        transition={{
          x: { duration: 0.9, ease: "easeOut" },
          opacity: { duration: 0.7 },
          rotate: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.9,
          },
          scale: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.9,
          },
        }}
      >
        <Image src="/assets/flower-middle-right.png" alt="" width={100} height={162} />
      </Box>
      <Box
        component={motion.div}
        sx={styles.flowerMiddleLeft}
        initial={{ x: -300, opacity: 0 }}
        animate={
          isOpen
            ? {
                x: 0,
                opacity: 1,
                rotate: [0, -3, 3, -3, 0],
                scale: [1, 1.025, 1, 1.025, 1],
              }
            : { x: -300, opacity: 0 }
        }
        transition={{
          x: { duration: 1, ease: "easeOut" },
          opacity: { duration: 0.8 },
          rotate: {
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          },
          scale: {
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          },
        }}
      >
        <Image src="/assets/flower-middle-left.png" alt="" width={111} height={185} />
      </Box>
      <Box
        component={motion.div}
        sx={styles.flowerBottomRight}
        initial={{ x: 300, y: 300, opacity: 0 }}
        animate={
          isOpen
            ? {
                x: 0,
                y: 0,
                opacity: 1,
                rotate: [0, 2, -2, 2, 0],
                scale: [1, 1.02, 1, 1.02, 1],
              }
            : { x: 300, y: 300, opacity: 0 }
        }
        transition={{
          x: { duration: 0.85, ease: "easeOut" },
          y: { duration: 0.85, ease: "easeOut" },
          opacity: { duration: 0.65 },
          rotate: {
            duration: 4.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.85,
          },
          scale: {
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.85,
          },
        }}
      >
        <Image src="/assets/flower-bottom-right.png" alt="" width={279} height={212} priority />
      </Box>

      <Box
        sx={{
          ...styles.overlay,
          opacity: isOpen ? 0 : 1,
          pointerEvents: isOpen ? "none" : "auto",
        }}
      />

      <Stack alignItems="center" spacing={10} sx={styles.content}>
        <Typography
          variant="overline"
          align="center"
          sx={{
            transition: "color 0.8s ease",
            color: isOpen ? "text.primary" : "rgba(255,255,255,0.85)",
          }}
        >
          THE WEDDING OF
        </Typography>

        <Stack alignItems="center" justifyContent="center" sx={styles.namesContainer}>
          <Box sx={styles.namesInner}>
            <Typography
              component="div"
              sx={{
                ...styles.dateVertical,
                color: isOpen ? "primary.main" : "rgba(255,255,255,0.25)",
              }}
            >
              28 03 26
            </Typography>
            <Typography
              variant="h4"
              sx={{
                ...styles.brideName,
                transition: "color 0.8s ease",
                color: isOpen ? "primary.dark" : "rgba(255,255,255,0.9)",
              }}
            >
              Ajeng
            </Typography>
            <Typography
              variant="h4"
              sx={{
                ...styles.groomName,
                transition: "color 0.8s ease",
                color: isOpen ? "primary.dark" : "rgba(255,255,255,0.9)",
              }}
            >
              Yaisir
            </Typography>
          </Box>
        </Stack>

        <Stack alignItems="center" spacing={1} sx={styles.guestInfo}>
          <Typography
            variant="body1"
            align="center"
            sx={{
              transition: "color 0.8s ease",
              color: isOpen ? "text.primary" : "rgba(255,255,255,0.7)",
            }}
          >
            Kepada Yth. Bapak/Ibu/Sdr/i:
          </Typography>
          <Typography
            variant="h5"
            align="center"
            sx={{
              transition: "color 0.8s ease",
              color: isOpen ? "text.secondary" : "rgba(255,255,255,0.95)",
              minHeight: "32px",
            }}
          >
            {isOpen ? guestName : displayedName}
            {!isOpen && <span style={{ opacity: 0.7 }}>|</span>}
          </Typography>
          <Typography
            variant="body1"
            align="center"
            sx={{
              transition: "color 0.8s ease",
              mt: 1,
              color: isOpen ? "text.primary" : "rgba(255,255,255,0.65)",
            }}
          >
            Mohon maaf jika ada kesalahan dalam penulisan nama dan gelar
          </Typography>
        </Stack>

        <Stack alignItems="center" justifyContent="center" sx={styles.actionArea}>
          <Box
            sx={{
              ...styles.buttonWrapper,
              opacity: isOpen ? 0 : 1,
              transform: isOpen ? "translateY(-8px)" : "translateY(0)",
              pointerEvents: isOpen ? "none" : "auto",
            }}
          >
            <Button
              variant="outlined"
              sx={styles.openButton}
              startIcon={<Sms size={20} color="currentColor" />}
              onClick={handleOpen}
            >
              Buka Undangan
            </Button>
          </Box>

          <Box
            sx={{
              ...styles.scrollWrapper,
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(8px)",
              pointerEvents: isOpen ? "auto" : "none",
            }}
          >
            <Box
              component="button"
              sx={styles.scrollButton}
              onClick={handleScrollDown}
              aria-label="Scroll down"
            >
              <ArrowDown size={20} color="#8b6f47" />
            </Box>
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    position: "relative",
    width: "100%",
    minHeight: "100dvh",
    backgroundColor: "background.default",
    overflow: "hidden",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(30, 26, 20, 0.72)",
    zIndex: 3,
    transition: "opacity 0.8s ease",
  },
  flowerTopLeft: {
    position: "absolute",
    top: -50,
    left: -50,
    zIndex: 1,
    "& img": { display: "block" },
  },
  flowerMiddleRight: {
    position: "absolute",
    top: 221,
    right: -15,
    zIndex: 1,
    "& img": { display: "block" },
  },
  flowerMiddleLeft: {
    position: "absolute",
    top: 380,
    left: -30,
    zIndex: 1,
    "& img": { display: "block" },
  },
  flowerBottomRight: {
    position: "absolute",
    bottom: -50,
    right: -50,
    zIndex: 1,
    "& img": { display: "block" },
  },
  content: {
    position: "relative",
    zIndex: 4,
    padding: "64px 24px",
    width: "100%",
    maxWidth: 390,
  },
  namesContainer: {
    width: 260,
    height: 216,
  },
  namesInner: {
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    width: 221,
    height: 216,
  },
  dateVertical: {
    position: "absolute",
    top: 0,
    left: "50%",
    transform: "translateX(-50%)",
    fontFamily: "'Mshtakan', sans-serif",
    fontWeight: 700,
    fontSize: "72px",
    lineHeight: "72px",
    display: "block",
    height: 216,
    width: 72,
    opacity: 0.18,
    letterSpacing: "8px",
    transition: "color 0.8s ease",
  },
  brideName: {
    position: "absolute",
    left: 22,
    top: 52,
  },
  groomName: {
    position: "absolute",
    left: 88,
    top: 132,
  },
  guestInfo: {
    width: "100%",
    maxWidth: 342,
  },
  actionArea: {
    position: "relative",
    width: "100%",
    height: 48,
  },
  buttonWrapper: {
    position: "absolute",
    transition: "opacity 0.5s ease, transform 0.5s ease",
  },
  openButton: {
    borderColor: "#dacdba",
    color: "#dacdba",
    borderRadius: 0,
    "&:hover": {
      borderColor: "#c4b49c",
      backgroundColor: "rgba(218,205,186,0.08)",
    },
  },
  scrollWrapper: {
    position: "absolute",
    transition: "opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s",
  },
  scrollButton: {
    background: "none",
    border: "1px solid",
    borderColor: "secondary.main",
    borderRadius: "50%",
    width: 40,
    height: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    padding: 0,
    animation: "bounce 1.8s ease-in-out infinite",
    "@keyframes bounce": {
      "0%, 100%": { transform: "translateY(0)" },
      "50%": { transform: "translateY(6px)" },
    },
  },
});
//#endregion
