"use client";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { ComponentOverrides } from "@/theme/overrides";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#6C63FF",
      light: "#9D97FF",
      dark: "#4A42CC",
    },
    secondary: {
      main: "#00D9A6",
      light: "#33E3BD",
      dark: "#00A87E",
    },
    background: {
      default: "#0B0E17",
      paper: "#121829",
    },
    success: {
      main: "#00E676",
    },
    error: {
      main: "#FF5252",
    },
    text: {
      primary: "#E8EAED",
      secondary: "#9AA0A6",
    },
    divider: "rgba(255,255,255,0.08)",
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: "rgba(11, 14, 23, 0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderColor: "rgba(255,255,255,0.1)",
          "&.Mui-selected": {
            backgroundColor: "rgba(108, 99, 255, 0.2)",
            color: "#6C63FF",
            borderColor: "rgba(108, 99, 255, 0.4)",
            "&:hover": {
              backgroundColor: "rgba(108, 99, 255, 0.3)",
            },
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 16,
          },
        },
      },
    },
    ...ComponentOverrides,
  },
});

export default function ThemeRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

declare module '@mui/material/ToggleButton' {
  interface ToggleButtonPropsColorOverrides {
    modern: true;
    retro: true;
  }
}