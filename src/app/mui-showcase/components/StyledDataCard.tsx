"use client";

import { ReactNode } from "react";
import { styled } from "@mui/material/styles";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

// ✅ styleOverride ด้วย styled() API
// สร้าง custom Card component ที่ override style ของ MUI Card

const GlassCard = styled(Card)(({ theme }) => ({
  // Glassmorphism effect
  background: "linear-gradient(135deg, rgba(108,99,255,0.12), rgba(0,217,166,0.06))",
  backdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: Number(theme.shape.borderRadius) * 1.5,
  position: "relative",
  overflow: "hidden",
  transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
  cursor: "pointer",

  // Gradient border glow effect (top)
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: "linear-gradient(90deg, #6C63FF, #00D9A6, #6C63FF)",
    backgroundSize: "200% 100%",
    animation: "shimmer 3s linear infinite",
  },

  // Hover animation
  "&:hover": {
    transform: "translateY(-6px) scale(1.02)",
    boxShadow: "0 20px 60px rgba(108, 99, 255, 0.25)",
    border: "1px solid rgba(108, 99, 255, 0.3)",
  },

  // Shimmer keyframes
  "@keyframes shimmer": {
    "0%": { backgroundPosition: "200% 0" },
    "100%": { backgroundPosition: "-200% 0" },
  },
}));

// Override style ของ Typography ภายใน card
const ValueText = styled(Typography)({
  fontSize: "2rem",
  fontWeight: 800,
  background: "linear-gradient(135deg, #E8EAED, #6C63FF)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  lineHeight: 1.2,
});

// ===== Component Props =====
interface StyledDataCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
}

// ===== Component =====
export default function StyledDataCard({
  title,
  value,
  subtitle,
  icon,
}: StyledDataCardProps) {
  return (
    <GlassCard>
      <CardContent sx={{ p: 3 }}>
        {/* Header: Icon + Title */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2,
          }}
        >
          {icon && (
            <Box sx={{ color: "primary.main", display: "flex" }}>{icon}</Box>
          )}
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontSize: "0.75rem",
            }}
          >
            {title}
          </Typography>
        </Box>

        {/* Value */}
        <ValueText>{value}</ValueText>

        {/* Subtitle */}
        {subtitle && (
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", mt: 1 }}
          >
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </GlassCard>
  );
}
