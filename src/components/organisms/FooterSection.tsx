//#region import
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { AnimateOnScroll } from "@/components/atoms/AnimateOnScroll";
//#endregion

export const FooterSection = () => {
  return (
    <Stack alignItems="center" justifyContent="center" spacing={4.5} sx={styles.wrapper}>
      <AnimateOnScroll animation="fadeUp">
        <Stack alignItems="center" spacing={0.75}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="subtitle1" color="textSecondary">
              SAVE
            </Typography>
            <Typography variant="h1">the</Typography>
            <Typography variant="subtitle1" color="textSecondary">
              DATE
            </Typography>
          </Stack>
          <Typography variant="body2">28 . 03 . 2026</Typography>
        </Stack>
      </AnimateOnScroll>

      <AnimateOnScroll animation="scaleIn" delay={0.3}>
        <Typography variant="h5">AJENG & YAISIR</Typography>
      </AnimateOnScroll>
    </Stack>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    backgroundColor: "background.paper",
    padding: "96px 24px",
    width: "100%",
  },
});
//#endregion
