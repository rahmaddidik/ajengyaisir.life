//#region import
import { SxProps, Theme } from "@mui/material";
//#endregion

type SxStyleMap<T extends string> = Record<T, SxProps<Theme>>;

export const generateSxStyle = <T extends string>(
  styles: SxStyleMap<T>
): SxStyleMap<T> => styles;
