//#region import
import { createTheme } from "@mui/material/styles";
//#endregion

declare module "@mui/material/styles" {
  interface Palette {
    accent: Palette["primary"];
  }
  interface PaletteOptions {
    accent?: PaletteOptions["primary"];
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    accent: true;
  }
}

const theme = createTheme({
  palette: {
    primary: {
      main: "#c09420",
      dark: "#b28b0b",
    },
    secondary: {
      main: "#8b6f47",
    },
    text: {
      primary: "#5a5a5a",
      secondary: "#000000",
    },
    background: {
      default: "#ffffff",
      paper: "#f5f1ed",
    },
    divider: "#d4a574",
    accent: {
      main: "#dacdba",
      light: "#e5ddd0",
      dark: "#d4a574",
      contrastText: "#000000",
    },
  },
  typography: {
    fontFamily: "'Raleway', sans-serif",
    h1: {
      fontFamily: "'Adelia', serif",
      fontSize: "16px",
      fontWeight: 400,
      color: "#c09420",
      letterSpacing: "0.8px",
      lineHeight: 2,
    },
    h2: {
      fontFamily: "'Mshtakan', sans-serif",
      fontSize: "48px",
      fontWeight: 700,
      color: "#c09420",
    },
    h3: {
      fontFamily: "'Adelia', serif",
      fontSize: "18px",
      fontWeight: 400,
      color: "#c09420",
      letterSpacing: "0.7px",
      lineHeight: 2,
    },
    h4: {
      fontFamily: "'Adelia', serif",
      fontSize: "28px",
      fontWeight: 400,
      color: "#b28b0b",
      lineHeight: "32px",
    },
    h5: {
      fontFamily: "'Raleway', sans-serif",
      fontSize: "20px",
      fontWeight: 600,
      color: "#8b6f47",
      letterSpacing: "2px",
    },
    h6: {
      fontFamily: "'Raleway', sans-serif",
      fontSize: "16px",
      fontWeight: 600,
      color: "#000000",
    },
    subtitle1: {
      fontFamily: "'Raleway', sans-serif",
      fontSize: "14px",
      fontWeight: 600,
      color: "#000000",
    },
    subtitle2: {
      fontFamily: "'Raleway', sans-serif",
      fontSize: "14px",
      fontWeight: 600,
      color: "#8b6f47",
    },
    body1: {
      fontFamily: "'Raleway', sans-serif",
      fontSize: "14px",
      fontWeight: 400,
      lineHeight: "22.75px",
      color: "#5a5a5a",
    },
    body2: {
      fontFamily: "'Raleway', sans-serif",
      fontSize: "14px",
      fontWeight: 400,
      color: "#5a5a5a",
    },
    caption: {
      fontFamily: "'Raleway', sans-serif",
      fontSize: "12px",
      fontWeight: 400,
      color: "#5a5a5a",
      lineHeight: "22.75px",
    },
    overline: {
      fontFamily: "'Raleway', sans-serif",
      fontSize: "14px",
      fontWeight: 400,
      color: "#5a5a5a",
      letterSpacing: "3px",
    },
    button: {
      fontFamily: "'Raleway', sans-serif",
      fontSize: "14px",
      fontWeight: 700,
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          padding: 0,
          overflowX: "hidden",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          height: 40,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "small",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
            fontFamily: "'Raleway', sans-serif",
            fontSize: "14px",
            backgroundColor: "#ffffff",
            "& fieldset": { borderColor: "#d4a574" },
            "&:hover fieldset": { borderColor: "#d4a574" },
            "&.Mui-focused fieldset": { borderColor: "#d4a574" },
          },
        },
      },
    },
  },
});

export default theme;
