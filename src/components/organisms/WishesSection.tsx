"use client";

//#region import
import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { motion } from "framer-motion";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { WishCard } from "@/components/molecules/WishCard";
import { AnimateOnScroll } from "@/components/atoms/AnimateOnScroll";
import { SAMPLE_WISHES } from "@/constants/weddingData";
import { IWish } from "@/models/IWish";
import { addWish, subscribeToWishes } from "@/services/wishesService";
//#endregion

interface IWishesSectionProps {
  guestName?: string;
}

export const WishesSection = ({ guestName = "" }: IWishesSectionProps) => {
  const [wishes, setWishes] = useState<IWish[]>(SAMPLE_WISHES);
  const [name, setName] = useState(guestName);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToWishes(
      (fetchedWishes) => {
        if (fetchedWishes.length > 0) {
          setWishes(fetchedWishes);
        }
        setIsLoading(false);
      },
      () => {
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleSubmit = async () => {
    if (!name.trim() || !message.trim()) return;
    
    setIsSubmitting(true);
    try {
      await addWish(name.trim(), message.trim());
      setName("");
      setMessage("");
    } catch (error) {
      console.error("Failed to submit wish:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box id="wishes" sx={styles.wrapper}>
      <Stack alignItems="center" spacing={10} sx={styles.content}>
        <SectionHeader title="Wedding Wishes" icon="message" />

        <Stack spacing={2} width="100%">
          <AnimateOnScroll animation="fadeUp" delay={0.2}>
          <Stack spacing={2} sx={styles.form}>
            <Stack spacing={1} width="100%">
              <Typography variant="subtitle1" component="label" color="textPrimary">
                Nama
              </Typography>
              <TextField
                placeholder="Masukkan nama Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
                fullWidth
                disabled={isSubmitting}
                sx={styles.input}
              />
            </Stack>
            <Stack spacing={1} width="100%">
              <Typography variant="subtitle1" component="label" color="textPrimary">
                Pesan
              </Typography>
              <TextField
                placeholder="Tulis ucapan dan doa Anda..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                fullWidth
                multiline
                rows={3}
                disabled={isSubmitting}
              />
            </Stack>
            <Button
              variant="contained"
              color="secondary"
              fullWidth
              onClick={handleSubmit}
              disabled={isSubmitting || !name.trim() || !message.trim()}
            >
              {isSubmitting ? <CircularProgress size={24} color="inherit" /> : "Kirim Pesan"}
            </Button>
          </Stack>
          </AnimateOnScroll>

          {isLoading ? (
            <Stack alignItems="center" py={4}>
              <CircularProgress size={32} color="secondary" />
            </Stack>
          ) : (
            <Stack spacing={2} width="100%" sx={styles.wishesContainer}>
              {wishes.map((wish, index) => (
                <motion.div
                  key={wish.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                >
                  <WishCard wish={wish} />
                </motion.div>
              ))}
            </Stack>
          )}
        </Stack>
      </Stack>
    </Box>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    backgroundColor: "background.default",
    padding: "48px 24px",
    width: "100%",
  },
  content: {
    flex: "1 0 0",
    minWidth: 0,
  },
  form: {
    backgroundColor: "background.paper",
    borderRadius: "12px",
    padding: "16px",
    width: "100%",
  },
  input: {
    "& .MuiOutlinedInput-root": {
      height: 44,
    },
  },
  wishesContainer: {
    maxHeight: 400,
    overflowY: "auto",
    overflowX: "hidden",
    "&::-webkit-scrollbar": {
      width: 6,
    },
    "&::-webkit-scrollbar-track": {
      backgroundColor: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#d4a574",
      borderRadius: 3,
    },
    "&::-webkit-scrollbar-thumb:hover": {
      backgroundColor: "#c09420",
    },
  },
});
//#endregion
