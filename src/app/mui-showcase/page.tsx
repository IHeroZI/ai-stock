"use client";

import {
  Container,
  Typography,
  Box,
  Grid,
  IconButton,
  Stack,
  Divider,
  Slider,
  Switch,
  ToggleButtonGroup,
  ToggleButton
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import BarChartIcon from "@mui/icons-material/BarChart";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import Link from "next/link";

// 🔹 Import custom styled components
import StyledDataCard from "./components/StyledDataCard";
import StyledActionButton from "./components/StyledActionButton";
import { useState } from "react";

export default function MuiShowcasePage() {

  const [alignment, setAlignment] = useState<string | null>('left');

  const handleAlignment = (event: React.MouseEvent<HTMLElement>, newAlignment: string | null) => {
    setAlignment(newAlignment);
  }

  return (
    <Box sx={{ minHeight: "100vh", pb: 6 }}>
      {/* Header */}
      <Box
        sx={{
          py: 3,
          px: 2,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          bgcolor: "rgba(11, 14, 23, 0.85)",
          backdropFilter: "blur(20px)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <Container maxWidth="md">
          <Stack direction="row" sx={{ alignItems: "center" }} spacing={2}>
            <IconButton component={Link} href="/" sx={{ color: "primary.main" }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(135deg, #6C63FF, #00D9A6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              🎨 MUI Components Showcase
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ mt: 4 }}>
        {/* ================================= */}
        {/* SECTION 1: StyledDataCard Showcase */}
        {/* ================================= */}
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
          📦 StyledDataCard — styled() override on MUI Card
        </Typography>

        <Grid container spacing={2.5} sx={{ mb: 5 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StyledDataCard
              title="Revenue"
              value="$84.2K"
              subtitle="↑ 12.5% vs last month"
              icon={<TrendingUpIcon />}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StyledDataCard
              title="Users"
              value="3,842"
              subtitle="↑ 8.1% active users"
              icon={<PeopleIcon />}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StyledDataCard
              title="Orders"
              value="1,205"
              subtitle="↑ 23 new today"
              icon={<ShoppingCartIcon />}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StyledDataCard
              title="Growth"
              value="94.7%"
              subtitle="Target: 95%"
              icon={<BarChartIcon />}
            />
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", mb: 5 }} />

        {/* ====================================== */}
        {/* SECTION 2: StyledActionButton Showcase */}
        {/* ====================================== */}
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
          🔘 StyledActionButton — styled() override on MUI Button
        </Typography>

        <Box
          sx={{
            p: 4,
            borderRadius: 3,
            border: "1px solid rgba(255,255,255,0.06)",
            bgcolor: "rgba(255,255,255,0.02)",
          }}
        >
          {/* Primary buttons */}
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", mb: 2, fontWeight: 600 }}
          >
            Primary Variant
          </Typography>
          <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap", mb: 3 }}>
            <StyledActionButton
              colorVariant="primary"
              startIcon={<RocketLaunchIcon />}
            >
              Launch Project
            </StyledActionButton>
            <StyledActionButton colorVariant="primary">
              Save Changes
            </StyledActionButton>
            <StyledActionButton
              colorVariant="primary"
              pulse
              startIcon={<AutoAwesomeIcon />}
            >
              Pulse Effect
            </StyledActionButton>
            <StyledActionButton colorVariant="primary" disabled>
              Disabled
            </StyledActionButton>
          </Stack>

          {/* Secondary buttons */}
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", mb: 2, fontWeight: 600 }}
          >
            Secondary Variant
          </Typography>
          <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }}>
            <StyledActionButton
              colorVariant="secondary"
              startIcon={<RocketLaunchIcon />}
            >
              Deploy Now
            </StyledActionButton>
            <StyledActionButton colorVariant="secondary">
              Confirm
            </StyledActionButton>
            <StyledActionButton colorVariant="secondary" pulse>
              Pulse Effect
            </StyledActionButton>
            <StyledActionButton colorVariant="secondary" disabled>
              Disabled
            </StyledActionButton>
          </Stack>
        </Box>
        <Box>
          <Typography variant="h6" sx={{ my: 2 }}>
            Slider
          </Typography>
          <Box sx={{ px: 2 }}>
            <Slider defaultValue={30} />
          </Box>
        </Box>
        <Box>
          <Typography variant="h6" sx={{ my: 2 }}>
            Switch
          </Typography>
          <Box sx={{ px: 2 }}>
            <Switch />
          </Box>
        </Box>
        <Box>
          <Typography variant="h6" sx={{ my: 2 }}>
            Toggle Button
          </Typography>
          <Box sx={{ px: 2 }}>
            <Grid container spacing={2}>
              <ToggleButtonGroup
                value={alignment}
                exclusive
                onChange={handleAlignment}
                aria-label="text alignment"
              >
                <ToggleButton value="left" aria-label="left aligned">
                  <FormatAlignLeftIcon />
                </ToggleButton>
                <ToggleButton value="center" aria-label="centered">
                  <FormatAlignCenterIcon />
                </ToggleButton>
                <ToggleButton value="right" aria-label="right aligned">
                  <FormatAlignRightIcon />
                </ToggleButton>
                <ToggleButton value="justify" aria-label="justified" disabled>
                  <FormatAlignJustifyIcon />
                </ToggleButton>
              </ToggleButtonGroup>

              <ToggleButtonGroup
                value={alignment}
                exclusive
                onChange={handleAlignment}
                aria-label="text alignment"
              >
                <ToggleButton value="left" aria-label="left aligned" color='modern'>
                  <FormatAlignLeftIcon />
                </ToggleButton>
                <ToggleButton value="center" aria-label="centered" color='modern'>
                  <FormatAlignCenterIcon />
                </ToggleButton>
                <ToggleButton value="right" aria-label="right aligned" color='modern'>
                  <FormatAlignRightIcon />
                </ToggleButton>
                <ToggleButton value="justify" aria-label="justified" disabled color='modern'>
                  <FormatAlignJustifyIcon />
                </ToggleButton>
              </ToggleButtonGroup>

              <ToggleButtonGroup
                value={alignment}
                exclusive
                onChange={handleAlignment}
                aria-label="text alignment"
              >
                <ToggleButton value="left" aria-label="left aligned" color='retro'>
                  <FormatAlignLeftIcon />
                </ToggleButton>
                <ToggleButton value="center" aria-label="centered" color='retro'>
                  <FormatAlignCenterIcon />
                </ToggleButton>
                <ToggleButton value="right" aria-label="right aligned" color='retro'>
                  <FormatAlignRightIcon />
                </ToggleButton>
                <ToggleButton value="justify" aria-label="justified" color='retro'>
                  <FormatAlignJustifyIcon />
                </ToggleButton>
              </ToggleButtonGroup>
            </Grid>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
