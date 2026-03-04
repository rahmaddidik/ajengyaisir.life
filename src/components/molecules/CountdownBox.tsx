"use client";

//#region import
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { generateSxStyle } from "@/theme/generateSxStyle";
//#endregion

interface ICountdownBoxProps {
  value: number;
  label: string;
}

export const CountdownBox = ({ value, label }: ICountdownBoxProps) => {
  const displayValue = value.toString().padStart(2, "0");

  return (
    <Stack alignItems="center" justifyContent="center" sx={styles.box}>
      <Typography variant="h2" color="textSecondary" align="center" sx={styles.value}>
        {displayValue}
      </Typography>
      <Typography variant="body1" color="textSecondary" align="center" sx={styles.label}>
        {label}
      </Typography>
    </Stack>
  );
};

//#region styles
const styles = generateSxStyle({
  box: {
    backgroundColor: "background.default",
    border: "1px solid",
    borderColor: "background.paper",
    borderRadius: "4px",
    padding: "8px",
    width: 56,
  },
  value: {
    fontSize: "32px",
    lineHeight: "normal",
  },
  label: {
    lineHeight: "normal",
  },
});
//#endregion
