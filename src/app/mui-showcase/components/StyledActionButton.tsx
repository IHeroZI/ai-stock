"use client";

import { ReactNode } from "react";
import { styled, keyframes } from "@mui/material/styles";
import Button, { ButtonProps } from "@mui/material/Button";

// ✅ styleOverride ด้วย styled() API
// สร้าง custom Button component ที่ override style ของ MUI Button

// Pulse animation keyframes
const pulseGlow = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(108, 99, 255, 0.4);
  }
  70% {
    box-shadow: 0 0 0 12px rgba(108, 99, 255, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(108, 99, 255, 0);
  }
`;

// สร้าง type สำหรับ custom props
interface StyledButtonOwnProps {
  colorVariant?: "primary" | "secondary";
}

// ===== styled() override =====
const GradientButton = styled(Button, {
  // กรอง custom props ไม่ให้ส่งไป DOM
  shouldForwardProp: (prop) => prop !== "colorVariant",
})<StyledButtonOwnProps>(({ colorVariant = "primary" }) => {
  const isPrimary = colorVariant === "primary";

  return {
    // Gradient background
    background: isPrimary
      ? "linear-gradient(135deg, #6C63FF 0%, #4A42CC 100%)"
      : "linear-gradient(135deg, #00D9A6 0%, #00A87E 100%)",
    color: isPrimary ? "#FFFFFF" : "#0B0E17",
    fontWeight: 700,
    fontSize: "0.875rem",
    letterSpacing: "0.03em",
    textTransform: "none" as const,
    padding: "10px 28px",
    borderRadius: "14px",
    border: "none",
    position: "relative" as const,
    overflow: "hidden",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",

    // Shine effect overlay
    "&::after": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-100%",
      width: "100%",
      height: "100%",
      background:
        "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
      transition: "left 0.5s ease",
    },

    // Hover state
    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: isPrimary
        ? "0 8px 30px rgba(108, 99, 255, 0.4)"
        : "0 8px 30px rgba(0, 217, 166, 0.4)",
      background: isPrimary
        ? "linear-gradient(135deg, #7D75FF 0%, #5A52DD 100%)"
        : "linear-gradient(135deg, #1AEFB8 0%, #00B88A 100%)",

      "&::after": {
        left: "100%",
      },
    },

    // Active/pressed state
    "&:active": {
      transform: "translateY(0)",
      boxShadow: "none",
    },

    // Pulse animation variant
    "&.pulse": {
      animation: `${pulseGlow} 2s ease-in-out infinite`,
    },

    // Disabled state
    "&.Mui-disabled": {
      background: "rgba(255,255,255,0.08)",
      color: "rgba(255,255,255,0.3)",
    },
  };
});

// ===== Component Props =====
interface StyledActionButtonProps extends Omit<ButtonProps, "color"> {
  colorVariant?: "primary" | "secondary";
  pulse?: boolean;
  children: ReactNode;
}

// ===== Component =====
export default function StyledActionButton({
  colorVariant = "primary",
  pulse = false,
  children,
  ...rest
}: StyledActionButtonProps) {
  return (
    <GradientButton
      colorVariant={colorVariant}
      className={pulse ? "pulse" : ""}
      disableElevation
      {...rest}
    >
      {children}
    </GradientButton>
  );
}
