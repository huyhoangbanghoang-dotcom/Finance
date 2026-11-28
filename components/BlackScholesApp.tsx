"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  calculateBlackScholes,
  OptionType,
  solveImpliedVolatility,
} from "../lib/blackScholes";
import { dictionary, Locale } from "../lib/dictionary";

export default function BlackScholesApp({ lang }: { lang: Locale }) {
  const t = dictionary[lang];

  const [S, setS] = useState<number>(100);
  const [K, setK] = useState<number>(100);
  const [days, setDays] = useState<number>(90);
  const [r, setR] = useState<number>(5.0);
  const [sigma, setSigma] = useState<number>(20.0);
  const [q, setQ] = useState<number>(0.0);

  const [chartType, setChartType] = useState<OptionType>("call");
  const [ivType, setIvType] = useState<OptionType>("call");
  const [ivMarketPrice, setIvMarketPrice] = useState<number>(4.61);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const T = Math.max(days, 1) / 365;

  const result = useMemo(
    () =>
      calculateBlackScholes({
        S,
        K,
        T,
        r: r / 100,
        sigma: sigma / 100,
        q: q / 100,
      }),
    [S, K, T, r, sigma, q]
  );

  const solvedIV = useMemo(
    () =>
      solveImpliedVolatility(
        ivMarketPrice,
        ivType,
        S,
        K,
        T,
        r / 100,
        q / 100
      ),
    [ivMarketPrice, ivType, S, K, T, r, q]
  );

  const callIntrinsic = Math.max(0, S - K);
  const putIntrinsic = Math.max(0, K - S);

  const chartData = useMemo(() => {
    const center = K > 0 ? K : 100;
    const minSpot = Math.max(1, Math.min(center * 0.65, S * 0.75));
    const maxSpot = Math.max(center * 1.35, S * 1.25);
    const steps = 60;
    const premium =
      chartType === "call" ? result.callPrice : result.putPrice;

    const points = [];
    for (let i = 0; i <= steps; i++) {
      const spot = minSpot + ((maxSpot - minSpot) * i) / steps;
      const expiryPayoff =
        chartType === "call"
          ? Math.max(0, spot - K) - premium
          : Math.max(0, K - spot) - premium;
      const currentBs = calculateBlackScholes({
        S: spot,
        K,
        T,
        r: r / 100,
        sigma: sigma / 100,
        q: q / 100,
      });
      const currentPnl =
        (chartType === "call" ? currentBs.callPrice : currentBs.putPrice) -
        premium;
      points.push({ spot, expiryPayoff, currentPnl });
    }
    return { points, minSpot, maxSpot };
  }, [S, K, T, r, sigma, q, chartType, result.callPrice, result.putPrice]);

  const svgWidth = 640;
  const svgHeight = 250;
  const pad = { top: 18, right: 20, bottom: 30, left: 52 };
  const plotW = svgWidth - pad.left - pad.right;
  const plotH = svgHeight - pad.top - pad.bottom;

  const allValues = chartData.points.flatMap((p) => [
    p.expiryPayoff,
    p.currentPnl,
    0,
  ]);
  const rawMinY = Math.min(...allValues);
  const rawMaxY = Math.max(...allValues);
  const spanY = Math.max(rawMaxY - rawMinY, 1);
  const minY = rawMinY - spanY * 0.08;
  const maxY = rawMaxY + spanY * 0.08;

  const toX = (spot: number) =>
    pad.left +
    ((spot - chartData.minSpot) / (chartData.maxSpot - chartData.minSpot)) *
      plotW;
  const toY = (val: number) =>
    pad.top + ((maxY - val) / (maxY - minY)) * plotH;

  const expiryPath = chartData.points
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"} ${toX(p.spot).toFixed(1)} ${toY(
          p.expiryPayoff
        ).toFixed(1)}`
    )
    .join(" ");

  const currentPath = chartData.points
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"} ${toX(p.spot).toFixed(1)} ${toY(
          p.currentPnl
        ).toFixed(1)}`
    )
    .join(" ");

  const applyPreset = (
    pS: number,
    pK: number,
    pDays: number,
    pR: number,
    pSigma: number,
    pQ: number
  ) => {
    setS(pS);
    setK(pK);
    setDays(pDays);
    setR(pR);
    setSigma(pSigma);
    setQ(pQ);
  };

  const handleSvgMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * svgWidth;
    const ratio = Math.max(0, Math.min(1, (relX - pad.left) / plotW));
    const idx = Math.round(ratio * (chartData.points.length - 1));
    setHoverIdx(idx);
  };

  const activePoint =
    hoverIdx !== null ? chartData.points[hoverIdx] : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 font-mono text-sm font-bold text-white">
              ∫dW
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-tight text-slate-900">
                  FinanceStochastic
                </span>
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                  Quant Lab
                </span>
              </div>
              <p className="hidden text-xs text-slate-500 sm:block">
                {t.brandSub}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
            <Link
              href="/en"
              className={`rounded-md px-3 py-1.5 transition ${
                lang === "en"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              EN
            </Link>
            <Link
              href="/vi"
              className={`rounded-md px-3 py-1.5 transition ${
                lang === "vi"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              VI
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Hero */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-block rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              {t.badge}
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.title}
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
              {t.subtitle}
            </p>
          </div>

          {/* Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">
              {t.presetsLabel}:
            </span>
            <button
              type="button"
              onClick={() => applyPreset(100, 100, 90, 5, 20, 0)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              {t.presets.atm}
            </button>
            <button
              type="button"
              onClick={() => applyPreset(180, 190, 60, 4.5, 55, 0)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              {t.presets.highVol}
            </button>
            <button
              type="button"
              onClick={() => applyPreset(130, 100, 180, 5, 22, 1.5)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              {t.presets.deepItm}
            </button>
            <button
              type="button"
              onClick={() => applyPreset(95, 90, 21, 5, 30, 0)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              {t.presets.shortPut}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Inputs & IV Solver */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="mb-4 text-base font-bold text-slate-900">
                {t.paramsTitle}
              </h2>

              <div className="space-y-4">
                {/* Spot S */}
                <div>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <label className="font-medium text-slate-700">
                      {t.spotLabel}
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0.1"
                      value={S}
                      onChange={(e) => setS(Math.max(0.1, Number(e.target.value)))}
                      className="w-24 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-right font-mono text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="300"
                    step="1"
                    value={Math.min(300, S)}
                    onChange={(e) => setS(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                {/* Strike K */}
                <div>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <label className="font-medium text-slate-700">
                      {t.strikeLabel}
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0.1"
                      value={K}
                      onChange={(e) => setK(Math.max(0.1, Number(e.target.value)))}
                      className="w-24 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-right font-mono text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="300"
                    step="1"
                    value={Math.min(300, K)}
                    onChange={(e) => setK(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                {/* Days to Maturity */}
                <div>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <label className="font-medium text-slate-700">
                      {t.daysLabel}{" "}
                      <span className="font-mono text-xs text-slate-400">
                        ({T.toFixed(3)} {t.yearsUnit})
                      </span>
                    </label>
                    <input
                      type="number"
                      step="1"
                      min="1"
                      max="1825"
                      value={days}
                      onChange={(e) =>
                        setDays(Math.max(1, Number(e.target.value)))
                      }
                      className="w-24 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-right font-mono text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="365"
                    step="1"
                    value={Math.min(365, days)}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                {/* Volatility */}
                <div>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <label className="font-medium text-slate-700">
                      {t.volLabel}
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0.1"
                      max="300"
                      value={sigma}
                      onChange={(e) =>
                        setSigma(Math.max(0.1, Number(e.target.value)))
                      }
                      className="w-24 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-right font-mono text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="120"
                    step="0.5"
                    value={Math.min(120, sigma)}
                    onChange={(e) => setSigma(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                {/* Rate & Dividend */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      {t.rateLabel}
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={r}
                      onChange={(e) => setR(Number(e.target.value))}
                      className="w-full rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      {t.divLabel}
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={q}
                      onChange={(e) => setQ(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* IV Solver */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  {t.ivTitle}
                </h2>
                <div className="flex rounded-md border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setIvType("call")}
                    className={`rounded px-2.5 py-1 ${
                      ivType === "call"
                        ? "bg-white text-emerald-700 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    Call
                  </button>
                  <button
                    type="button"
                    onClick={() => setIvType("put")}
                    className={`rounded px-2.5 py-1 ${
                      ivType === "put"
                        ? "bg-white text-rose-700 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    Put
                  </button>
                </div>
              </div>
              <p className="mt-1 text-xs text-slate-500">{t.ivDesc}</p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    {t.ivMarketLabel}
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    min="0.01"
                    value={ivMarketPrice}
                    onChange={(e) => setIvMarketPrice(Number(e.target.value))}
                    className="w-full rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm font-semibold text-slate-900"
                  />
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5">
                  <div className="text-[11px] font-medium text-slate-500">
                    {t.ivResultLabel}
                  </div>
                  {solvedIV !== null ? (
                    <div className="font-mono text-lg font-bold text-blue-700">
                      {(solvedIV * 100).toFixed(2)}%
                    </div>
                  ) : (
                    <div className="mt-0.5 text-xs font-medium text-rose-600">
                      {t.ivInvalid}
                    </div>
                  )}
                </div>
              </div>

              {solvedIV !== null && (
                <button
                  type="button"
                  onClick={() => setSigma(Number((solvedIV * 100).toFixed(2)))}
                  className="mt-3 w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  {t.ivApply} ({(solvedIV * 100).toFixed(2)}%)
                </button>
              )}
            </section>
          </div>

          {/* Right Column: Prices, Payoff Chart, Greeks */}
          <div className="space-y-6 lg:col-span-7">
            {/* Call & Put Valuation Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {t.callTitle}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    N(d₁) = {result.Nd1.toFixed(4)}
                  </span>
                </div>
                <div className="mt-2 font-mono text-3xl font-bold text-slate-900">
                  ${result.callPrice.toFixed(4)}
                </div>
                <div className="mt-3 flex justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                  <span>
                    {t.intrinsic}:{" "}
                    <strong className="font-mono text-slate-900">
                      ${callIntrinsic.toFixed(2)}
                    </strong>
                  </span>
                  <span>
                    {t.timeValue}:{" "}
                    <strong className="font-mono text-slate-900">
                      ${Math.max(0, result.callPrice - callIntrinsic).toFixed(2)}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-rose-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                    {t.putTitle}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    N(d₂) = {result.Nd2.toFixed(4)}
                  </span>
                </div>
                <div className="mt-2 font-mono text-3xl font-bold text-slate-900">
                  ${result.putPrice.toFixed(4)}
                </div>
                <div className="mt-3 flex justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                  <span>
                    {t.intrinsic}:{" "}
                    <strong className="font-mono text-slate-900">
                      ${putIntrinsic.toFixed(2)}
                    </strong>
                  </span>
                  <span>
                    {t.timeValue}:{" "}
                    <strong className="font-mono text-slate-900">
                      ${Math.max(0, result.putPrice - putIntrinsic).toFixed(2)}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Intermediate d1, d2 & Parity Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs shadow-xs">
              <div className="flex items-center gap-4 font-mono text-slate-700">
                <span>
                  d₁ = <strong>{result.d1.toFixed(4)}</strong>
                </span>
                <span>
                  d₂ = <strong>{result.d2.toFixed(4)}</strong>
                </span>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                ✓ {t.parityOk} (Δ = {result.parityDiff.toExponential(1)})
              </span>
            </div>

            {/* Interactive Payoff SVG Chart */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  {t.chartTitle}
                </h2>
                <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setChartType("call")}
                    className={`rounded-md px-3 py-1 ${
                      chartType === "call"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    {t.chartCall}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartType("put")}
                    className={`rounded-md px-3 py-1 ${
                      chartType === "put"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    {t.chartPut}
                  </button>
                </div>
              </div>

              {/* Legend & Hover Readout */}
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="inline-block h-0.5 w-4 bg-slate-800" />
                    {t.legendExpiry}
                  </span>
                  <span className="flex items-center gap-1.5 text-blue-700">
                    <span className="inline-block h-0.5 w-4 bg-blue-600" />
                    {t.legendCurrent}
                  </span>
                </div>

                {activePoint && (
                  <div className="flex items-center gap-3 rounded bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-800">
                    <span>
                      {t.hoverSpot}: <strong>${activePoint.spot.toFixed(2)}</strong>
                    </span>
                    <span>
                      {t.hoverExpiry}:{" "}
                      <strong
                        className={
                          activePoint.expiryPayoff >= 0
                            ? "text-emerald-700"
                            : "text-rose-700"
                        }
                      >
                        {activePoint.expiryPayoff >= 0 ? "+" : ""}
                        {activePoint.expiryPayoff.toFixed(2)}
                      </strong>
                    </span>
                    <span>
                      {t.hoverTheory}:{" "}
                      <strong className="text-blue-700">
                        {activePoint.currentPnl >= 0 ? "+" : ""}
                        {activePoint.currentPnl.toFixed(2)}
                      </strong>
                    </span>
                  </div>
                )}
              </div>

              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                onMouseMove={handleSvgMove}
                onMouseLeave={() => setHoverIdx(null)}
                className="w-full cursor-crosshair select-none overflow-visible"
              >
                {/* Zero Axis */}
                <line
                  x1={pad.left}
                  y1={toY(0)}
                  x2={svgWidth - pad.right}
                  y2={toY(0)}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                {/* Strike Line */}
                <line
                  x1={toX(K)}
                  y1={pad.top}
                  x2={toX(K)}
                  y2={svgHeight - pad.bottom}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <text
                  x={toX(K)}
                  y={svgHeight - 10}
                  textAnchor="middle"
                  className="fill-slate-500 font-mono text-[10px]"
                >
                  K=${K}
                </text>

                {/* Current Spot Marker */}
                {S >= chartData.minSpot && S <= chartData.maxSpot && (
                  <line
                    x1={toX(S)}
                    y1={pad.top}
                    x2={toX(S)}
                    y2={svgHeight - pad.bottom}
                    stroke="#2563eb"
                    strokeDasharray="2 3"
                    strokeWidth="1.2"
                  />
                )}

                {/* Curves */}
                <path
                  d={expiryPath}
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="2"
                />
                <path
                  d={currentPath}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.2"
                />

                {/* Y Axis Labels */}
                <text
                  x={pad.left - 8}
                  y={toY(0) + 3}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  0
                </text>
                <text
                  x={pad.left - 8}
                  y={pad.top + 8}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  +{maxY.toFixed(0)}
                </text>
                <text
                  x={pad.left - 8}
                  y={svgHeight - pad.bottom}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  {minY.toFixed(0)}
                </text>

                {/* Hover Crosshair */}
                {activePoint && (
                  <>
                    <line
                      x1={toX(activePoint.spot)}
                      y1={pad.top}
                      x2={toX(activePoint.spot)}
                      y2={svgHeight - pad.bottom}
                      stroke="#64748b"
                      strokeWidth="1"
                    />
                    <circle
                      cx={toX(activePoint.spot)}
                      cy={toY(activePoint.expiryPayoff)}
                      r="4"
                      fill="#1e293b"
                    />
                    <circle
                      cx={toX(activePoint.spot)}
                      cy={toY(activePoint.currentPnl)}
                      r="4"
                      fill="#2563eb"
                    />
                  </>
                )}
              </svg>
            </section>

            {/* Greeks Sensitivity Table */}
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
              <div className="border-b border-slate-200 px-5 py-3.5">
                <h2 className="text-base font-bold text-slate-900">
                  {t.greeksTitle}
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-2.5">{t.greekCol}</th>
                      <th className="px-4 py-2.5 text-right">{t.callCol}</th>
                      <th className="px-4 py-2.5 text-right">{t.putCol}</th>
                      <th className="px-4 py-2.5">{t.meaningCol}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-slate-900">
                        Delta (Δ)
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-emerald-700">
                        {result.callDelta.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-rose-700">
                        {result.putDelta.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-slate-600">
                        {t.greeksDesc.delta}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-slate-900">
                        Gamma (Γ)
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-slate-800">
                        {result.gamma.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-slate-800">
                        {result.gamma.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-slate-600">
                        {t.greeksDesc.gamma}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-slate-900">
                        Vega (ν)
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-slate-800">
                        {result.vega.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-slate-800">
                        {result.vega.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-slate-600">
                        {t.greeksDesc.vega}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-slate-900">
                        Theta (Θ)
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-rose-700">
                        {result.callTheta.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-rose-700">
                        {result.putTheta.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-slate-600">
                        {t.greeksDesc.theta}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-slate-900">
                        Rho (ρ)
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-slate-800">
                        {result.callRho.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-slate-800">
                        {result.putRho.toFixed(4)}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-slate-600">
                        {t.greeksDesc.rho}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
