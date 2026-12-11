export type MetalObservation = {
  date: string;
  instrument: string;
  instrument_id: string;
  value: number;
  close: number;
  prev_close: number;
  change_pct: number;
  status: string;
};

export type MetalSource = {
  id: string;
  name: string;
  url: string;
  licence: string;
  retrieved_at: string;
};

export type MetalRateResponse = {
  generated_at: string;
  unit: { quantity: string; currency: string };
  sources: MetalSource[];
  observations: MetalObservation[];
};

const GOLD_URL = "https://snapdata.dev/api/v1/gold/in/latest.json";
const SILVER_URL = "https://snapdata.dev/api/v1/silver/in/latest.json";

async function fetchMetalRate(url: string): Promise<MetalRateResponse | null> {
  try {
    // Revalidate hourly — bullion rates update a few times a day, not every request.
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return (await res.json()) as MetalRateResponse;
  } catch {
    return null;
  }
}

export const fetchGoldRate = () => fetchMetalRate(GOLD_URL);
export const fetchSilverRate = () => fetchMetalRate(SILVER_URL);
