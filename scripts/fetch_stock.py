#!/usr/bin/env python3
"""
Fetch stock data using yfinance.
Outputs JSON to stdout for consumption by the Next.js API route.
"""

import argparse
import json
import sys

try:
    import yfinance as yf
except ImportError:
    print(json.dumps({"error": "yfinance is not installed. Run: pip install yfinance"}))
    sys.exit(1)


def fetch_stock(symbol: str, period: str = "1mo") -> dict:
    """Fetch stock data for a given symbol and period."""
    try:
        ticker = yf.Ticker(symbol)
        hist = ticker.history(period=period)

        if hist.empty:
            return {"error": f"No data found for symbol '{symbol}'"}

        # Get ticker info safely
        info = ticker.info or {}
        name = info.get("shortName") or info.get("longName") or symbol
        currency = info.get("currency", "USD")

        # Current price info
        current_price = None
        previous_close = info.get("previousClose") or info.get("regularMarketPreviousClose")

        if not hist.empty:
            current_price = float(hist["Close"].iloc[-1])

        if current_price is None:
            current_price = info.get("currentPrice") or info.get("regularMarketPrice", 0)

        # Calculate change
        change = 0.0
        change_percent = 0.0
        if previous_close and current_price:
            change = current_price - previous_close
            change_percent = (change / previous_close) * 100

        # Build data array
        data = []
        for date, row in hist.iterrows():
            data.append({
                "date": date.strftime("%Y-%m-%d"),
                "open": round(float(row["Open"]), 2),
                "high": round(float(row["High"]), 2),
                "low": round(float(row["Low"]), 2),
                "close": round(float(row["Close"]), 2),
                "volume": int(row["Volume"]),
            })

        return {
            "symbol": symbol.upper(),
            "name": name,
            "currency": currency,
            "currentPrice": round(current_price, 2),
            "change": round(change, 2),
            "changePercent": round(change_percent, 2),
            "data": data,
        }

    except Exception as e:
        return {"error": str(e)}


def main():
    parser = argparse.ArgumentParser(description="Fetch stock data via yfinance")
    parser.add_argument("--symbol", required=True, help="Stock ticker symbol (e.g. AAPL)")
    parser.add_argument("--period", default="1mo",
                        help="Data period: 1mo, 3mo, 6mo, 1y, 2y, 5y, max")
    args = parser.parse_args()

    result = fetch_stock(args.symbol, args.period)
    print(json.dumps(result))


if __name__ == "__main__":
    main()
