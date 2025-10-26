"use client";
import { useState } from "react";
import { Card, CardContent } from "../components/card";
import { Button } from "../components/button";

export default function RiskDashboard() {
  const [S0, setS0] = useState(1500);
  const [Sliq, setSliq] = useState(1212);
  const [sigma, setSigma] = useState(0.8);
  const [t, setT] = useState(1);
  const [prob, setProb] = useState<number | null>(null);

  const erf = (x: number): number => {
    const sign = Math.sign(x);
    x = Math.abs(x);
    const a1 = 0.278393,
      a2 = 0.230389,
      a3 = 0.000972,
      a4 = 0.078108;
    const t = 1 / (1 + a1 * x + a2 * x ** 2 + a3 * x ** 3 + a4 * x ** 4);
    const y = 1 - t ** 4;
    return sign * y;
  };

  const calcProb = () => {
    const z = Math.log(Sliq / S0) / (sigma * Math.sqrt(t));
    const phi = 0.5 * (1 + erf(z / Math.SQRT2));
    const p = 2 * phi;
    setProb(Math.min(1, Math.max(0, p)));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <CardContent className="space-y-4 p-6">
          <h1 className="text-2xl font-bold text-center">
            DeFi Liquidation Risk
          </h1>

          <div className="space-y-2">
            <label className="text-sm font-medium">S₀ (Current Price)</label>
            <input
              type="number"
              value={S0}
              onChange={(e) => setS0(+e.target.value)}
              className="w-full border rounded p-2"
            />

            <label className="text-sm font-medium">
              Sₗᵢq (Liquidation Price)
            </label>
            <input
              type="number"
              value={Sliq}
              onChange={(e) => setSliq(+e.target.value)}
              className="w-full border rounded p-2"
            />

            <label className="text-sm font-medium">σ (Volatility)</label>
            <input
              type="number"
              step="0.01"
              value={sigma}
              onChange={(e) => setSigma(+e.target.value)}
              className="w-full border rounded p-2"
            />

            <label className="text-sm font-medium">t (Time Horizon)</label>
            <input
              type="number"
              step="0.1"
              value={t}
              onChange={(e) => setT(+e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>

          <Button className="w-full" onClick={calcProb}>
            Compute
          </Button>

          {prob !== null && (
            <div className="text-center mt-4">
              <p className="text-lg font-semibold">
                Liquidation Probability: {(prob * 100).toFixed(2)}%
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
