import { type NextRequest } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";
import path from "path";

const execFileAsync = promisify(execFile);

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const symbol = searchParams.get("symbol") || "AAPL";
  const period = searchParams.get("period") || "1mo";

  // Validate inputs
  const validPeriods = ["1mo", "3mo", "6mo", "1y", "2y", "5y", "max"];
  if (!validPeriods.includes(period)) {
    return Response.json(
      { error: `Invalid period. Valid: ${validPeriods.join(", ")}` },
      { status: 400 }
    );
  }

  if (!/^[A-Za-z0-9.^=-]{1,10}$/.test(symbol)) {
    return Response.json(
      { error: "Invalid symbol format" },
      { status: 400 }
    );
  }

  try {
    const scriptPath = path.join(process.cwd(), "scripts", "fetch_stock.py");

    const { stdout, stderr } = await execFileAsync("python", [
      scriptPath,
      "--symbol",
      symbol,
      "--period",
      period,
    ], {
      timeout: 30000,
    });

    if (stderr) {
      console.warn("Python stderr:", stderr);
    }

    const data = JSON.parse(stdout);

    if (data.error) {
      return Response.json({ error: data.error }, { status: 404 });
    }

    return Response.json(data);
  } catch (error: unknown) {
    console.error("Stock API error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json(
      { error: `Failed to fetch stock data: ${message}` },
      { status: 500 }
    );
  }
}