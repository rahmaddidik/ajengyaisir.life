//#region import
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Map } from "iconsax-react";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { AnimateOnScroll } from "@/components/atoms/AnimateOnScroll";
import { VENUE_ADDRESS, VENUE_MAP_URL } from "@/constants/weddingData";
//#endregion

export const LocationSection = () => {
  return (
    <Box id="location" sx={styles.wrapper}>
      <Stack alignItems="center" spacing={10} sx={styles.content}>
        <SectionHeader title="Event Location" icon="location" />

        <AnimateOnScroll animation="scaleIn" delay={0.2} style={{ width: "100%" }}>
        <Stack spacing={2} width="100%">
          <Box sx={styles.mapPlaceholder}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3954.2965635148566!2d109.43509907500356!3d-7.651225992364988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zN8KwMzknMDQuNCJTIDEwOcKwMjYnMTUuNiJF!5e0!3m2!1sen!2sid!4v1772549895705!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: 8 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Wedding Venue Map"
            />
          </Box>
          <Typography variant="body2" align="center" sx={styles.addressText}>
            {VENUE_ADDRESS.split("\n").map((line, index) => (
              <Box component="span" key={index}>
                {line}
                {index === 0 && <br />}
              </Box>
            ))}
          </Typography>
        </Stack>
        </AnimateOnScroll>

        <AnimateOnScroll animation="slideUp" delay={0.3}>
        <Button
          variant="contained"
          color="accent"
          sx={styles.accentButton}
          startIcon={<Map variant="Outline" size={20} color="currentColor" />}
          href={VENUE_MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Direction
        </Button>
        </AnimateOnScroll>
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
  mapPlaceholder: {
    width: "100%",
    height: 209,
    backgroundColor: "background.paper",
    borderRadius: "8px",
    overflow: "hidden",
  },
  addressText: {
    letterSpacing: "-0.1504px",
  },
  accentButton: {
    borderRadius: 0,
  },
});
//#endregion
