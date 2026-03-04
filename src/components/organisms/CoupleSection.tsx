//#region import
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Heart } from "iconsax-react";
import { motion } from "framer-motion";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { AnimateOnScroll } from "@/components/atoms/AnimateOnScroll";
import { BRIDE, GROOM, QURAN_VERSE, QURAN_REFERENCE } from "@/constants/weddingData";
//#endregion

export const CoupleSection = () => {
  return (
    <Box id="couple" sx={styles.wrapper}>
      <Stack alignItems="center" spacing={6} sx={styles.content}>
        <SectionHeader title="We are getting married" icon="heart" variant="h3" />
        <AnimateOnScroll animation="fadeUp" delay={0.2}>
          <Stack alignItems="center" spacing={2} width="100%">
            <Typography variant="body1" align="center" sx={styles.verseText}>
              {QURAN_VERSE}
            </Typography>
            <Typography variant="subtitle2" sx={styles.verseReference}>
              {QURAN_REFERENCE}
            </Typography>
          </Stack>
        </AnimateOnScroll>

        <Stack alignItems="center" spacing={2} width="100%">
          <AnimateOnScroll animation="fadeRight" delay={0.1}>
            <Stack alignItems="center" width="100%">
              <Typography variant="h1" align="center" color="primary.dark" sx={styles.personName}>
                {BRIDE.fullName}
              </Typography>
              <Typography variant="body2" align="center" sx={styles.personDetail}>
                {BRIDE.parentInfo}
              </Typography>
              <Typography variant="body2" align="center" sx={styles.personDetail}>
                {BRIDE.address}
              </Typography>
            </Stack>
          </AnimateOnScroll>

          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart size={32} variant="Outline" color="#c09420" />
          </motion.div>

          <AnimateOnScroll animation="fadeLeft" delay={0.3}>
            <Stack alignItems="center" width="100%">
              <Typography variant="h1" align="center" color="primary.dark" sx={styles.personName}>
                {GROOM.fullName}
              </Typography>
              <Typography variant="body2" align="center" sx={styles.personDetail}>
                {GROOM.parentInfo}
              </Typography>
              <Typography variant="body2" align="center" sx={styles.personDetail}>
                {GROOM.address}
              </Typography>
            </Stack>
          </AnimateOnScroll>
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
  verseText: {
    whiteSpace: "pre-wrap",
    lineHeight: 1.5,
  },
  verseReference: {
    letterSpacing: "-0.3125px",
  },
  personName: {
    lineHeight: "48px",
  },
  personDetail: {
    letterSpacing: "-0.1504px",
  },
});
//#endregion
