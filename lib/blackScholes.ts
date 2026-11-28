export type OptionType = "call" | "put";

export interface BSInputs {
  S: number;
  K: number;
  T: number;
  r: number;
  sigma: number;
  q: number;
}

export interface BSResult {
  callPrice: number;
  putPrice: number;
  d1: number;
  d2: number;
  Nd1: number;
  Nd2: number;
  callDelta: number;
  putDelta: number;
  gamma: number;
  vega: number;
  callTheta: number;
  putTheta: number;
  callRho: number;
  putRho: number;
  parityDiff: number;
}

export function normPDF(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

export function normCDF(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * absX);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf =
    1 -
    (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) *
      t *
      Math.exp(-absX * absX));
  return 0.5 * (1 + sign * erf);
}

export function calculateBlackScholes(inputs: BSInputs): BSResult {
  const S = Math.max(inputs.S, 1e-6);
  const K = Math.max(inputs.K, 1e-6);
  const T = Math.max(inputs.T, 1e-6);
  const sigma = Math.max(inputs.sigma, 1e-6);
  const { r, q } = inputs;

  const sqrtT = Math.sqrt(T);
  const d1 =
    (Math.log(S / K) + (r - q + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
  const d2 = d1 - sigma * sqrtT;

  const expQT = Math.exp(-q * T);
  const expRT = Math.exp(-r * T);

  const Nd1 = normCDF(d1);
  const Nd2 = normCDF(d2);
  const NnegD1 = normCDF(-d1);
  const NnegD2 = normCDF(-d2);
  const nd1 = normPDF(d1);

  const callPrice = S * expQT * Nd1 - K * expRT * Nd2;
  const putPrice = K * expRT * NnegD2 - S * expQT * NnegD1;

  const callDelta = expQT * Nd1;
  const putDelta = expQT * (Nd1 - 1);
  const gamma = (expQT * nd1) / (S * sigma * sqrtT);
  const vega = (S * expQT * nd1 * sqrtT) / 100;

  const callTheta =
    (-(S * expQT * nd1 * sigma) / (2 * sqrtT) -
      r * K * expRT * Nd2 +
      q * S * expQT * Nd1) /
    365;
  const putTheta =
    (-(S * expQT * nd1 * sigma) / (2 * sqrtT) +
      r * K * expRT * NnegD2 -
      q * S * expQT * NnegD1) /
    365;

  const callRho = (K * T * expRT * Nd2) / 100;
  const putRho = (-K * T * expRT * NnegD2) / 100;
  const parityDiff = Math.abs(callPrice - putPrice - (S * expQT - K * expRT));

  return {
    callPrice,
    putPrice,
    d1,
    d2,
    Nd1,
    Nd2,
    callDelta,
    putDelta,
    gamma,
    vega,
    callTheta,
    putTheta,
    callRho,
    putRho,
    parityDiff,
  };
}

export function solveImpliedVolatility(
  marketPrice: number,
  type: OptionType,
  S: number,
  K: number,
  T: number,
  r: number,
  q: number
): number | null {
  if (marketPrice <= 0 || S <= 0 || K <= 0 || T <= 0) return null;

  const expQT = Math.exp(-q * T);
  const expRT = Math.exp(-r * T);
  const lowerBound =
    type === "call"
      ? Math.max(0, S * expQT - K * expRT)
      : Math.max(0, K * expRT - S * expQT);
  const upperBound = type === "call" ? S * expQT : K * expRT;

  if (marketPrice <= lowerBound + 1e-7 || marketPrice >= upperBound - 1e-7) {
    return null;
  }

  let low = 1e-5;
  let high = 5.0;
  let sigma = 0.25;

  for (let i = 0; i < 100; i++) {
    const res = calculateBlackScholes({ S, K, T, r, sigma, q });
    const price = type === "call" ? res.callPrice : res.putPrice;
    const diff = price - marketPrice;

    if (Math.abs(diff) < 1e-7) return sigma;

    if (diff > 0) high = sigma;
    else low = sigma;

    const rawVega = res.vega * 100;
    if (rawVega > 1e-8) {
      const candidate = sigma - diff / rawVega;
      if (candidate > low && candidate < high) {
        sigma = candidate;
        continue;
      }
    }
    sigma = 0.5 * (low + high);
  }

  return sigma;
}
