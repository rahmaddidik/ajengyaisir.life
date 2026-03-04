//#region import
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { SectionIcon } from "@/components/atoms/SectionIcon";
import { AnimateOnScroll } from "@/components/atoms/AnimateOnScroll";
import { Gift, Location, MessageText, Calendar, Gallery, Link } from "iconsax-react";
//#endregion

type IconType = "gift" | "location" | "message" | "calendar" | "heart" | "gallery";

interface ISectionHeaderProps {
  title: string;
  icon: IconType;
  variant?: "h1" | "h3";
}

const ICON_MAP: Record<IconType, React.ElementType> = {
  gift: Gift,
  location: Location,
  message: MessageText,
  calendar: Calendar,
  heart: Link,
  gallery: Gallery,
};

export const SectionHeader = ({ title, icon, variant = "h1" }: ISectionHeaderProps) => {
  const IconComponent = ICON_MAP[icon];

  return (
    <AnimateOnScroll animation="fadeUp">
      <Stack alignItems="center" spacing={2} sx={styles.wrapper}>
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <SectionIcon>
            <IconComponent size={32} variant="Outline" color="currentColor" />
          </SectionIcon>
        </motion.div>
        <Typography variant={variant} align="center" noWrap>
          {title}
        </Typography>
      </Stack>
    </AnimateOnScroll>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    width: 226,
  },
});
//#endregion
