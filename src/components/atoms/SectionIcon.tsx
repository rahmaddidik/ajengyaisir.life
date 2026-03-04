//#region import
import Box from "@mui/material/Box";
import { generateSxStyle } from "@/theme/generateSxStyle";
//#endregion

interface ISectionIconProps {
  children: React.ReactNode;
  size?: number;
}

export const SectionIcon = ({ children, size = 48 }: ISectionIconProps) => {
  return (
    <Box sx={{ ...styles.wrapper, width: size, height: size }}>{children}</Box>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "primary.main",
  },
});
//#endregion
