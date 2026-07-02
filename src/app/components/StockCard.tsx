"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Box,
  Skeleton,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

interface MiniStockData {
  symbol: string;
  name: string;
  currency: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  data: Array<{ date: string; close: number }>;
}

interface StockCardProps {
  symbol: string;
  selected?: boolean;
  onClick?: (symbol: string) => void;
}

export default function StockCard({
  symbol,
  selected = false,
  onClick,
}: StockCardProps) {
  const [stock, setStock] = useState<MiniStockData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const res = await fetch(
          `/api/stock?symbol=${encodeURIComponent(symbol)}&period=1mo`
        );
        const result = await res.json();
        if (!result.error) {
          setStock(result);
        }
      } catch (err) {
        console.error(`Failed to fetch ${symbol}`, err);
      } finally {
        setLoading(false);
      }
    };
    fetchStock();
  }, [symbol]);

  const isPositive = stock ? stock.change >= 0 : true;
  const accentColor = isPositive ? "#00E676" : "#FF5252";

  return (
    <Card
      sx={{
        background: selected
          ? "linear-gradient(135deg, rgba(108,99,255,0.12) 0%, rgba(18,24,41,0.9) 100%)"
          : "linear-gradient(135deg, rgba(18,24,41,0.7) 0%, rgba(11,14,23,0.9) 100%)",
        border: selected
          ? "1px solid rgba(108,99,255,0.4)"
          : "1px solid rgba(255,255,255,0.06)",
        borderRadius: 3,
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          border: "1px solid rgba(108,99,255,0.3)",
          transform: "translateY(-2px)",
          boxShadow: "0 8px 32px rgba(108, 99, 255, 0.1)",
        },
      }}
    >
      <CardActionArea
        onClick={() => onClick?.(symbol)}
        sx={{ p: 0 }}
      >
        <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
          {loading ? (
            <>
              <Skeleton width={60} height={20} />
              <Skeleton width={100} height={32} sx={{ mt: 0.5 }} />
              <Skeleton
                variant="rounded"
                height={40}
                sx={{ mt: 1, borderRadius: 1 }}
              />
            </>
          ) : stock ? (
            <>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, letterSpacing: "0.03em" }}
                >
                  {stock.symbol}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.3,
                    color: accentColor,
                  }}
                >
                  {isPositive ? (
                    <TrendingUpIcon sx={{ fontSize: 14 }} />
                  ) : (
                    <TrendingDownIcon sx={{ fontSize: 14 }} />
                  )}
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    {isPositive ? "+" : ""}
                    {stock.changePercent.toFixed(2)}%
                  </Typography>
                </Box>
              </Box>

              <Typography variant="caption" sx={{ color: "text.secondary" }} noWrap>
                {stock.name}
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mt: 0.5,
                  fontSize: "1.1rem",
                }}
              >
                ${stock.currentPrice.toFixed(2)}
              </Typography>

              {/* Mini sparkline */}
              <Box sx={{ height: 40, width: "100%", mt: 1 }}>
                <ResponsiveContainer>
                  <AreaChart data={stock.data.slice(-14)}>
                    <defs>
                      <linearGradient
                        id={`mini-grad-${symbol}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor={accentColor}
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor={accentColor}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="close"
                      stroke={accentColor}
                      strokeWidth={1.5}
                      fill={`url(#mini-grad-${symbol})`}
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </>
          ) : (
            <Typography variant="caption" color="error">
              Failed to load {symbol}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
