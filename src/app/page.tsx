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
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import QueryStatsIcon from '@mui/icons-material/QueryStats';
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
      </Container>
    </Box>
  );
}