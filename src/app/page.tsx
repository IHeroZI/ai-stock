"use client";

import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Grid,
  Card,
  CardContent,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import SchoolIcon from "@mui/icons-material/School";
import PaletteIcon from "@mui/icons-material/Palette";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Link from "next/link";
import StockChart from "./components/StockChart";
import StockCard from "./components/StockCard";

const WATCHLIST = ["AAPL", "MSFT", "GOOGL", "TSLA", "AMZN", "NVDA"];

export default function Home() {
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL");
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = () => {
    const trimmed = searchInput.trim().toUpperCase();
    if (trimmed) {
      setSelectedSymbol(trimmed);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", pb: 6 }}>
      {/* App Bar */}
      <AppBar position="sticky" elevation={0}>
        <Toolbar sx={{ gap: 2 }}>
          <QueryStatsIcon sx={{ color: "primary.main", fontSize: 28 }} />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(135deg, #6C63FF, #00D9A6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              flexGrow: 0,
              mr: 2,
            }}
          >
            Stock-Dashboard
          </Typography>

          <TextField
            size="small"
            placeholder="Search symbol (e.g. AAPL, TSLA)"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "text.secondary", fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={handleSearch}
                      sx={{ color: "primary.main" }}
                    >
                      <SearchIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              maxWidth: 360,
              flexGrow: 1,
              "& .MuiOutlinedInput-root": {
                bgcolor: "rgba(255,255,255,0.04)",
              },
            }}
          />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {/* Watchlist */}
        <Typography
          variant="subtitle2"
          sx={{
            color: "text.secondary",
            mb: 2,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            fontWeight: 600,
          }}
        >
          Watchlist
        </Typography>

        <Grid container spacing={2} sx={{ mb: 4 }}>
          {WATCHLIST.map((sym) => (
            <Grid key={sym} size={{ xs: 6, sm: 4, md: 2 }}>
              <StockCard
                symbol={sym}
                selected={sym === selectedSymbol}
                onClick={setSelectedSymbol}
              />
            </Grid>
          ))}
        </Grid>

        {/* Main Chart */}
        <StockChart symbol={selectedSymbol} />

        {/* ======================== */}
        {/* Navigation to Learning Pages */}
        {/* ======================== */}
        <Typography
          variant="subtitle2"
          sx={{
            color: "text.secondary",
            mt: 5,
            mb: 2,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            fontWeight: 600,
          }}
        >
          📚 Learning Pages
        </Typography>

        <Grid container spacing={2.5}>
          {/* MobX Learning */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Card
              component={Link}
              href="/learn-mobx"
              sx={{
                display: "block",
                textDecoration: "none",
                background:
                  "linear-gradient(135deg, rgba(108,99,255,0.12), rgba(0,217,166,0.06))",
                border: "1px solid rgba(108,99,255,0.2)",
                transition: "all 0.3s ease",
                cursor: "pointer",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 12px 40px rgba(108,99,255,0.2)",
                  border: "1px solid rgba(108,99,255,0.4)",
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Stack
                  direction="row"
                  sx={{ alignItems: "center", justifyContent: "space-between" }}
                >
                  <Stack direction="row" sx={{ alignItems: "center" }} spacing={2}>
                    <SchoolIcon
                      sx={{ color: "primary.main", fontSize: 32 }}
                    />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        📘 Learn MobX
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        Counter & Todo — observable, action, computed
                      </Typography>
                    </Box>
                  </Stack>
                  <ArrowForwardIcon sx={{ color: "text.secondary" }} />
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* MUI Showcase */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Card
              component={Link}
              href="/mui-showcase"
              sx={{
                display: "block",
                textDecoration: "none",
                background:
                  "linear-gradient(135deg, rgba(0,217,166,0.12), rgba(108,99,255,0.06))",
                border: "1px solid rgba(0,217,166,0.2)",
                transition: "all 0.3s ease",
                cursor: "pointer",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 12px 40px rgba(0,217,166,0.2)",
                  border: "1px solid rgba(0,217,166,0.4)",
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Stack
                  direction="row"
                  sx={{ alignItems: "center", justifyContent: "space-between" }}
                >
                  <Stack direction="row" sx={{ alignItems: "center" }} spacing={2}>
                    <PaletteIcon
                      sx={{ color: "secondary.main", fontSize: 32 }}
                    />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        🎨 MUI Components
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        styled() override — DataCard & ActionButton
                      </Typography>
                    </Box>
                  </Stack>
                  <ArrowForwardIcon sx={{ color: "text.secondary" }} />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}