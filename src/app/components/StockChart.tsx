"use client";

import { useEffect, useRef, useState } from "react";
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
import ShowChartIcon from "@mui/icons-material/ShowChart";
import CandlestickChartIcon from "@mui/icons-material/CandlestickChart";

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

type ChartType = "line" | "candlestick";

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

export default function StockChart({ symbol }: { symbol: string }) {
  const [stockInfo, setStockInfo] = useState<StockInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [period, setPeriod] = useState("1mo");
  const [chartType, setChartType] = useState<ChartType>("line");

  const chartContainerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const chartInstanceRef = useRef<any>(null);

  // Fetch data
  useEffect(() => {
    let cancelled = false;
    const fetchStock = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/stock?symbol=${encodeURIComponent(symbol)}&period=${period}`
        );
        const result = await res.json();
        if (cancelled) return;
        if (result.error) {
          setError(result.error);
          setStockInfo(null);
        } else {
          setStockInfo(result);
        }
      } catch (err) {
        if (cancelled) return;
        console.error("Failed to fetch stock data", err);
        setError("Failed to fetch stock data. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchStock();
    return () => { cancelled = true; };
  }, [symbol, period]);

  // Build / rebuild chart when data or chartType changes
  useEffect(() => {
    if (!chartContainerRef.current || !stockInfo || stockInfo.data.length === 0) return;

    // Dynamically import to avoid SSR issues
    let disposed = false;

    const buildChart = async () => {
      const { createChart, ColorType, CandlestickSeries, AreaSeries, HistogramSeries } = await import("lightweight-charts");

      if (disposed || !chartContainerRef.current) return;

      // Dispose old chart
      if (chartInstanceRef.current) {
        try { chartInstanceRef.current.remove(); } catch { /* already removed */ }
        chartInstanceRef.current = null;
      }

      // Clear any leftover DOM elements (React strict mode can leave orphans)
      const container = chartContainerRef.current;
      const isPos = stockInfo.change >= 0;
      const accent = isPos ? "#00E676" : "#FF5252";
      container.innerHTML = "";

      const chart = createChart(container, {
        layout: {
          background: { type: ColorType.Solid, color: "#121829" },
          textColor: "#9AA0A6",
          fontFamily: '"Inter", "Roboto", sans-serif',
          fontSize: 11,
        },
        grid: {
          vertLines: { color: "rgba(255,255,255,0.04)" },
          horzLines: { color: "rgba(255,255,255,0.04)" },
        },
        width: container.clientWidth,
        height: 400,
        crosshair: {
          vertLine: {
            color: "rgba(108, 99, 255, 0.4)",
            labelBackgroundColor: "#6C63FF",
          },
          horzLine: {
            color: "rgba(108, 99, 255, 0.4)",
            labelBackgroundColor: "#6C63FF",
          },
        },
        rightPriceScale: {
          borderColor: "rgba(255,255,255,0.08)",
        },
        timeScale: {
          borderColor: "rgba(255,255,255,0.08)",
          timeVisible: false,
        },
      });

      chartInstanceRef.current = chart;

      // Main series
      if (chartType === "candlestick") {
        const series = chart.addSeries(CandlestickSeries, {
          upColor: "#00E676",
          downColor: "#FF5252",
          borderUpColor: "#00E676",
          borderDownColor: "#FF5252",
          wickUpColor: "#00E676",
          wickDownColor: "#FF5252",
        });
        series.setData(
          stockInfo.data.map((d) => ({
            time: d.date,
            open: d.open,
            high: d.high,
            low: d.low,
            close: d.close,
          }))
        );
      } else {
        const series = chart.addSeries(AreaSeries, {
          lineColor: accent,
          lineWidth: 2,
          topColor: isPos
            ? "rgba(0, 230, 118, 0.25)"
            : "rgba(255, 82, 82, 0.25)",
          bottomColor: "rgba(0, 0, 0, 0)",
          crosshairMarkerRadius: 5,
          crosshairMarkerBorderColor: "#121829",
          crosshairMarkerBorderWidth: 2,
          crosshairMarkerBackgroundColor: accent,
        });
        series.setData(
          stockInfo.data.map((d) => ({
            time: d.date,
            value: d.close,
          }))
        );
      }

      // Volume histogram
      const volumeSeries = chart.addSeries(HistogramSeries, {
        priceFormat: { type: "volume" },
        priceScaleId: "volume",
      });
      chart.priceScale("volume").applyOptions({
        scaleMargins: { top: 0.85, bottom: 0 },
      });
      volumeSeries.setData(
        stockInfo.data.map((d) => ({
          time: d.date,
          value: d.volume,
          color:
            d.close >= d.open
              ? "rgba(0, 230, 118, 0.2)"
              : "rgba(255, 82, 82, 0.2)",
        }))
      );

      chart.timeScale().fitContent();

      // Resize observer
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          chart.applyOptions({ width: entry.contentRect.width });
        }
      });
      ro.observe(container);

      // Store cleanup references
      chartInstanceRef.current = chart;
      chartInstanceRef.current._ro = ro;
    };

    buildChart();

    return () => {
      disposed = true;
      if (chartInstanceRef.current) {
        if (chartInstanceRef.current._ro) {
          chartInstanceRef.current._ro.disconnect();
        }
        chartInstanceRef.current.remove();
        chartInstanceRef.current = null;
      }
    };
  // stockInfo reference changes on each fetch, so we key on symbol+period+chartType
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stockInfo, chartType]);

  const isPositive = stockInfo ? stockInfo.change >= 0 : true;
  const accentColor = isPositive ? "#00E676" : "#FF5252";

  return (
    <Card
      sx={{
        background:
          "linear-gradient(135deg, rgba(18,24,41,0.9) 0%, rgba(11,14,23,0.95) 100%)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 3,
        overflow: "hidden",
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

          {/* Controls */}
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {/* Chart Type Toggle */}
            <ToggleButtonGroup
              value={chartType}
              exclusive
              onChange={(_, val) => { if (val) setChartType(val); }}
              size="small"
            >
              <ToggleButton value="line" sx={{ px: 1.5 }}>
                <ShowChartIcon sx={{ fontSize: 18, mr: 0.5 }} />
                Line
              </ToggleButton>
              <ToggleButton value="candlestick" sx={{ px: 1.5 }}>
                <CandlestickChartIcon sx={{ fontSize: 18, mr: 0.5 }} />
                Candle
              </ToggleButton>
            </ToggleButtonGroup>

            {/* Period Selector */}
            <ToggleButtonGroup
              value={period}
              exclusive
              onChange={(_, val) => { if (val) setPeriod(val); }}
              size="small"
            >
              {PERIODS.map((p) => (
                <ToggleButton key={p.value} value={p.value} sx={{ px: 2 }}>
                  {p.label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Box>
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
            height={400}
            sx={{ borderRadius: 2, bgcolor: "rgba(255,255,255,0.04)" }}
          />
        ) : stockInfo && stockInfo.data.length > 0 ? (
          <Box
            ref={chartContainerRef}
            sx={{
              width: "100%",
              height: 400,
              mt: 1,
            }}
          />
        ) : null}
      </CardContent>
    </Card>
  );
}