//#region import
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { IWish } from "@/models/IWish";
//#endregion

interface IWishCardProps {
  wish: IWish;
}

export const WishCard = ({ wish }: IWishCardProps) => {
  return (
    <Stack spacing={0.5} sx={styles.card}>
      <Typography variant="subtitle1" color="secondary" sx={styles.name}>
        {wish.name}
      </Typography>
      <Typography variant="body2">
        {wish.message}
      </Typography>
    </Stack>
  );
};

//#region styles
const styles = generateSxStyle({
  card: {
    backgroundColor: "background.paper",
    borderRadius: "12px",
    padding: "16px",
    width: "100%",
  },
  name: {
    lineHeight: "24px",
  },
});
//#endregion
