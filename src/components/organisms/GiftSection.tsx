"use client";

//#region import
import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import { CardSend, Copy } from "iconsax-react";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { AnimateOnScroll } from "@/components/atoms/AnimateOnScroll";
import {
  BANK_ACCOUNT,
  GIFT_ADDRESS,
  GIFT_DESCRIPTION,
} from "@/constants/weddingData";
import { copyToClipboard } from "@/utils/clipboard";
//#endregion

export const GiftSection = () => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleCopyAccount = () => {
    copyToClipboard(BANK_ACCOUNT.number);
    setSnackbarMessage("Nomor rekening berhasil disalin!");
    setSnackbarOpen(true);
  };

  const handleCopyAddress = () => {
    copyToClipboard(GIFT_ADDRESS);
    setSnackbarMessage("Alamat berhasil disalin!");
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box id="gift" sx={styles.wrapper}>
      <Stack alignItems="center" spacing={3} sx={styles.content}>
        <Stack alignItems="center" spacing={2} width="100%">
          <SectionHeader title="Wedding Gift" icon="gift" />
          <AnimateOnScroll animation="fadeIn" delay={0.2}>
            <Typography variant="body2" align="center">
              {GIFT_DESCRIPTION}
            </Typography>
          </AnimateOnScroll>
        </Stack>

        <AnimateOnScroll animation="slideUp" delay={0.2} style={{ width: "100%" }}>
        <Stack alignItems="center" spacing={2} sx={styles.card}>
          <Stack alignItems="center" justifyContent="center" sx={styles.iconCircle}>
            <CardSend size={32} variant="Outline" color="currentColor" />
          </Stack>
          <Typography variant="h1">Amplop Digital</Typography>
          <Stack spacing={0.25} width="100%">
            <Typography variant="body2" align="center" sx={styles.letterSpacing}>
              {BANK_ACCOUNT.bank}
            </Typography>
            <Typography variant="body2" align="center" sx={styles.accountNumber}>
              {BANK_ACCOUNT.number}
            </Typography>
            <Typography variant="body2" align="center" sx={styles.letterSpacing}>
              a/n {BANK_ACCOUNT.name}
            </Typography>
          </Stack>
          <Button
            variant="outlined"
            color="secondary"
            sx={styles.copyButton}
            startIcon={<Copy size={16} color="currentColor" />}
            onClick={handleCopyAccount}
          >
            Salin No. Rekening
          </Button>
        </Stack>
        </AnimateOnScroll>

        <AnimateOnScroll animation="slideUp" delay={0.3} style={{ width: "100%" }}>
        <Stack alignItems="center" spacing={2} sx={styles.card}>
          <Typography variant="h1">Alamat Kirim Kado</Typography>
          <Typography variant="body2" align="center" sx={styles.letterSpacing}>
            {GIFT_ADDRESS}
          </Typography>
          <Button
            variant="outlined"
            color="secondary"
            sx={styles.copyButton}
            startIcon={<Copy size={16} variant="Outline" color="currentColor" />}
            onClick={handleCopyAddress}
          >
            Salin Alamat
          </Button>
        </Stack>
        </AnimateOnScroll>
      </Stack>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message={snackbarMessage}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    background: "linear-gradient(to bottom, #f5f1ed, #ffffff)",
    padding: "48px 16px",
    width: "100%",
  },
  content: {
    flex: "1 0 0",
    minWidth: 0,
  },
  card: {
    backgroundColor: "background.default",
    borderRadius: "12px",
    boxShadow: "0px 0px 6px 0px rgba(0,0,0,0.02), 0px 2px 4px 0px rgba(0,0,0,0.08)",
    padding: "24px 16px",
    width: "100%",
  },
  iconCircle: {
    backgroundColor: "background.paper",
    borderRadius: "50%",
    width: 64,
    height: 64,
  },
  letterSpacing: {
    letterSpacing: "-0.1504px",
  },
  accountNumber: {
    fontSize: "18px",
    lineHeight: "28px",
    letterSpacing: "-0.4395px",
  },
  copyButton: {
    fontWeight: 500,
    letterSpacing: "-0.3125px",
    borderRadius: "9999px",
    padding: "12px",
  },
});
//#endregion
