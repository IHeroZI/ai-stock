"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Skeleton,
  Alert,
  ToggleButton,
  ToggleButtonGroup,
  Chip,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

interface StockDataPoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface StockInfo {
  symbol: string;
  name: string;
  currency: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  data: StockDataPoint[];
  error?: string;
}

const PERIODS = [
  { value: "1mo", label: "1M" },
  { value: "3mo", label: "3M" },
  { value: "6mo", label: "6M" },
  { value: "1y", label: "1Y" },
  { value: "5y", label: "5Y" },
];

function formatCurrency(value: number, currency: string = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(value);
}

function formatVolume(value: number) {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toString();
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: StockDataPoint }>;
  label?: string;
  currency?: string;
}

function CustomTooltip({ active, payload, currency = "USD" }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <Box
      sx={{
        background: "rgba(18, 24, 41, 0.95)",
        border: "1px solid rgba(108, 99, 255, 0.3)",
        borderRadius: 2,
        p: 1.5,
        backdropFilter: "blur(10px)",
      }}
    >
      <Typography variant="caption" sx={{ color: "#9AA0A6" }}>
        {d.date}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        Close: {formatCurrency(d.close, currency)}
      </Typography>
      <Typography variant="caption" sx={{ color: "#9AA0A6" }}>
        O: {formatCurrency(d.open, currency)} &nbsp; H:{" "}
        {formatCurrency(d.high, currency)} &nbsp; L:{" "}
        {formatCurrency(d.low, currency)}
      </Typography>
      <br />
      <Typography variant="caption" sx={{ color: "#9AA0A6" }}>
        Vol: {formatVolume(d.volume)}
      </Typography>
    </Box>
  );
}

export default function StockChart({ symbol }: { symbol: string }) {
  const [stockInfo, setStockInfo] = useState<StockInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [period, setPeriod] = useState("1mo");

  useEffect(() => {
    const fetchStock = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/stock?symbol=${encodeURIComponent(symbol)}&period=${period}`
        );
        const result = await res.json();
        if (result.error) {
          setError(result.error);
          setStockInfo(null);
        } else {
          setStockInfo(result);
        }
      } catch (err) {
        console.error("Failed to fetch stock data", err);
        setError("Failed to fetch stock data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchStock();
  }, [symbol, period]);

  const isPositive = stockInfo ? stockInfo.change >= 0 : true;
  const accentColor = isPositive ? "#00E676" : "#FF5252";
  const gradientId = `gradient-${symbol.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <Card
      sx={{
        background:
          "linear-gradient(135deg, rgba(18,24,41,0.9) 0%, rgba(11,14,23,0.95) 100%)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 3,
        overflow: "visible",
      }}
    >
      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 2,
            mb: 2,
          }}
        >
          <Box>
            {loading ? (
              <>
                <Skeleton width={120} height={32} />
                <Skeleton width={200} height={48} />
              </>
            ) : stockInfo ? (
              <>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, letterSpacing: "0.02em" }}
                  >
                    {stockInfo.symbol}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary" }}
                  >
                    {stockInfo.name}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      background: `linear-gradient(135deg, #fff 0%, ${accentColor} 100%)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {formatCurrency(stockInfo.currentPrice, stockInfo.currency)}
                  </Typography>
                  <Chip
                    icon={
                      isPositive ? (
                        <TrendingUpIcon sx={{ fontSize: 16 }} />
                      ) : (
                        <TrendingDownIcon sx={{ fontSize: 16 }} />
                      )
                    }
                    label={`${isPositive ? "+" : ""}${stockInfo.change.toFixed(2)} (${isPositive ? "+" : ""}${stockInfo.changePercent.toFixed(2)}%)`}
                    size="small"
                    sx={{
                      bgcolor: isPositive
                        ? "rgba(0, 230, 118, 0.12)"
                        : "rgba(255, 82, 82, 0.12)",
                      color: accentColor,
                      fontWeight: 600,
                      "& .MuiChip-icon": { color: accentColor },
                      border: `1px solid ${isPositive ? "rgba(0,230,118,0.3)" : "rgba(255,82,82,0.3)"}`,
                    }}
                  />
                </Box>
              </>
            ) : null}
          </Box>

          {/* Period Selector */}
          <ToggleButtonGroup
            value={period}
            exclusive
            onChange={(_, val) => val && setPeriod(val)}
            size="small"
          >
            {PERIODS.map((p) => (
              <ToggleButton key={p.value} value={p.value} sx={{ px: 2 }}>
                {p.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>

        {/* Error */}
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* Chart */}
        {loading ? (
          <Skeleton
            variant="rounded"
            height={320}
            sx={{ borderRadius: 2, bgcolor: "rgba(255,255,255,0.04)" }}
          />
        ) : stockInfo && stockInfo.data.length > 0 ? (
          <>
            <Box sx={{ height: 320, width: "100%", mt: 1 }}>
              <ResponsiveContainer>
                <AreaChart
                  data={stockInfo.data}
                  margin={{ top: 5, right: 5, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id={gradientId}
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
                  <XAxis
                    dataKey="date"
                    stroke="#4A4E54"
                    tick={{ fill: "#9AA0A6", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    interval="preserveStartEnd"
                    tickFormatter={(val: string) => {
                      const d = new Date(val);
                      return `${d.getDate()}/${d.getMonth() + 1}`;
                    }}
                  />
                  <YAxis
                    domain={["auto", "auto"]}
                    stroke="#4A4E54"
                    tick={{ fill: "#9AA0A6", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    width={70}
                    tickFormatter={(val: number) => `$${val.toFixed(0)}`}
                  />
                  <Tooltip
                    content={
                      <CustomTooltip currency={stockInfo.currency} />
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="close"
                    stroke={accentColor}
                    strokeWidth={2.5}
                    fill={`url(#${gradientId})`}
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: accentColor,
                      stroke: "#121829",
                      strokeWidth: 2,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>

            {/* Volume Bar Chart */}
            <Box sx={{ height: 80, width: "100%", mt: 1 }}>
              <ResponsiveContainer>
                <BarChart
                  data={stockInfo.data}
                  margin={{ top: 0, right: 5, left: 0, bottom: 0 }}
                >
                  <XAxis dataKey="date" hide />
                  <YAxis hide />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload as StockDataPoint;
                      return (
                        <Box
                          sx={{
                            background: "rgba(18, 24, 41, 0.95)",
                            border: "1px solid rgba(108, 99, 255, 0.3)",
                            borderRadius: 1,
                            px: 1,
                            py: 0.5,
                          }}
                        >
                          <Typography variant="caption">
                            Vol: {formatVolume(d.volume)}
                          </Typography>
                        </Box>
                      );
                    }}
                  />
                  <Bar
                    dataKey="volume"
                    fill="rgba(108, 99, 255, 0.25)"
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </>
        ) : null}
      </CardContent>
    </Card>
  );
}