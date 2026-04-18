"use client";
import { useEffect, useState } from "react";

type PriceData = {
  ltc_usd: number;
  ltc_idr: number;
  change_24h: number;
  market_cap: number;
  volume_24h: number;
};

export default function Home() {
  const [price, setPrice] = useState<PriceData | null>(null);
  const [ltcAmount, setLtcAmount] = useState("1");
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState("");

  async function fetchPrice() {
    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=litecoin&vs_currencies=usd,idr&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true"
      );
      const data = await res.json();
      setPrice({
        ltc_usd: data.litecoin.usd,
        ltc_idr: data.litecoin.idr,
        change_24h: data.litecoin.usd_24h_change,
        market_cap: data.litecoin.usd_market_cap,
        volume_24h: data.litecoin.usd_24h_vol,
      });
      setLastUpdate(new Date().toLocaleTimeString("id-ID"));
    } catch {
      console.error("Gagal fetch harga");
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchPrice();
    const interval = setInterval(fetchPrice, 30000);
    return () => clearInterval(interval);
  }, []);

  const ltcNum = parseFloat(ltcAmount) || 0;
  const inUsd = price
    ? (ltcNum * price.ltc_usd).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : "0.00";
  const inIdr = price
    ? (ltcNum * price.ltc_idr).toLocaleString("id-ID")
    : "0";
  const isPositive = price ? price.change_24h >= 0 : true;

  return (
    <main style={s.main}>
      <div style={s.header}>
        <div style={s.headerLeft}>
          <div style={s.logo}>LTC</div>
          <div>
            <div style={s.title}>LitVM Dashboard</div>
            <div style={s.subtitle}>Litecoin Real-time Explorer</div>
          </div>
        </div>
        <div style={s.liveBadge}>LIVE</div>
      </div>

      <div style={s.priceCard}>
        {loading ? (
          <div style={s.loadingText}>Memuat data...</div>
        ) : (
          <div>
            <div style={s.priceLabel}>Harga Litecoin (LTC)</div>
            <div style={s.priceMain}>
              {"$" + price?.ltc_usd.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
            <div style={s.priceIdr}>
              {"Rp " + price?.ltc_idr.toLocaleString("id-ID")}
            </div>
            <div
              style={{
                ...s.changeBadge,
                background: isPositive ? "#0f2e1a" : "#2e0f0f",
                color: isPositive ? "#1D9E75" : "#e05555",
                border: "1px solid " + (isPositive ? "#1D9E75" : "#e05555"),
              }}
            >
              {isPositive ? "Naik " : "Turun "}
              {Math.abs(price?.change_24h ?? 0).toFixed(2) + "% 24j"}
            </div>
            <div style={s.updateText}>{"Update: " + lastUpdate}</div>
          </div>
        )}
      </div>

      <div style={s.statsGrid}>
        <div style={s.statCard}>
          <div style={s.statLabel}>Market Cap</div>
          <div style={s.statValue}>
            {loading ? "..." : "$" + ((price?.market_cap ?? 0) / 1e9).toFixed(2) + "B"}
          </div>
        </div>
        <div style={s.statCard}>
          <div style={s.statLabel}>Volume 24j</div>
          <div style={s.statValue}>
            {loading ? "..." : "$" + ((price?.volume_24h ?? 0) / 1e6).toFixed(0) + "M"}
          </div>
        </div>
        <div style={s.statCard}>
          <div style={s.statLabel}>Builders Aktif</div>
          <div style={s.statValue}>120+</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statLabel}>Network</div>
          <div style={s.statValue}>Testnet</div>
        </div>
      </div>

      <div style={s.section}>
        <div style={s.sectionTitle}>Kalkulator LTC</div>
        <div style={s.calcCard}>
          <div style={s.calcRow}>
            <input
              style={s.calcInput}
              type="number"
              value={ltcAmount}
              onChange={(e) => setLtcAmount(e.target.value)}
              placeholder="Jumlah LTC"
              min="0"
            />
            <div style={s.calcUnit}>LTC</div>
          </div>
          <div style={s.calcResult}>
            <div style={s.calcResultRow}>
              <span style={s.calcResultLabel}>USD</span>
              <span style={s.calcResultValue}>{"$" + inUsd}</span>
            </div>
            <div style={s.calcDivider} />
            <div style={s.calcResultRow}>
              <span style={s.calcResultLabel}>IDR</span>
              <span style={s.calcResultValue}>{"Rp " + inIdr}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={s.section}>
        <div style={s.sectionTitle}>LitVM Builders Program</div>
        <div style={s.infoCard}>
          <div style={s.infoRow}>
            <div style={s.infoIcon}>*</div>
            <div>
              <div style={s.infoTitle}>Incentivized Testnet</div>
              <div style={s.infoDesc}>Deploy di Litecoin EVM rollup pertama</div>
            </div>
          </div>
          <div style={s.infoRow}>
            <div style={s.infoIcon}>*</div>
            <div>
              <div style={s.infoTitle}>AI Ecosystem</div>
              <div style={s.infoDesc}>AI agents dan autonomous trading dApps</div>
            </div>
          </div>
          <div style={s.infoRow}>
            <div style={s.infoIcon}>*</div>
            <div>
              <div style={s.infoTitle}>Real-World Assets</div>
              <div style={s.infoDesc}>Tokenisasi properti dan komoditas</div>
            </div>
          </div>
          <div style={s.infoRow}>
            <div style={s.infoIcon}>*</div>
            <div>
              <div style={s.infoTitle}>DeFi and Yield Markets</div>
              <div style={s.infoDesc}>AMM, lending pools di atas Litecoin</div>
            </div>
          </div>
          <a href="https://builders.litvm.com" target="_blank" rel="noopener noreferrer" style={s.applyBtn}>Daftar Builders Program</a>
        </div>
      </div>

      <div style={s.footer}>
        Data dari CoinGecko - diperbarui setiap 30 detik
      </div>
    </main>
  );
}

const s: Record<string, React.CSSProperties> = {
  main: {
    minHeight: "100vh",
    background: "#090e09",
    color: "#c8e6c8",
    padding: "16px",
    maxWidth: "480px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    paddingTop: "8px",
  },
  headerLeft: { display: "flex", alignItems: "center", gap: "12px" },
  logo: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    background: "#1D9E75",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: 700,
    color: "white",
  },
  title: {
    fontFamily: "monospace",
    fontSize: "16px",
    fontWeight: 700,
    color: "#e8f5e8",
  },
  subtitle: { fontSize: "11px", color: "#4a7a4a", marginTop: "2px" },
  liveBadge: {
    padding: "4px 10px",
    borderRadius: "20px",
    border: "1px solid #1D9E75",
    color: "#1D9E75",
    fontSize: "11px",
    fontWeight: 700,
    fontFamily: "monospace",
  },
  priceCard: {
    background: "#0d150d",
    border: "1px solid #1a3a2a",
    borderRadius: "16px",
    padding: "24px",
    textAlign: "center",
    marginBottom: "16px",
  },
  loadingText: { color: "#4a7a4a", fontSize: "14px" },
  priceLabel: { fontSize: "12px", color: "#4a7a4a", marginBottom: "8px" },
  priceMain: {
    fontSize: "42px",
    fontWeight: 700,
    color: "#e8f5e8",
    fontFamily: "monospace",
    letterSpacing: "-1px",
  },
  priceIdr: { fontSize: "16px", color: "#1D9E75", marginTop: "4px" },
  changeBadge: {
    display: "inline-block",
    padding: "4px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: 600,
    marginTop: "12px",
    fontFamily: "monospace",
  },
  updateText: { fontSize: "11px", color: "#2a4a2a", marginTop: "10px" },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginBottom: "16px",
  },
  statCard: {
    background: "#0d150d",
    border: "1px solid #1a3a2a",
    borderRadius: "12px",
    padding: "14px",
  },
  statLabel: { fontSize: "11px", color: "#4a7a4a", marginBottom: "6px" },
  statValue: {
    fontSize: "20px",
    fontWeight: 700,
    color: "#e8f5e8",
    fontFamily: "monospace",
  },
  section: { marginBottom: "16px" },
  sectionTitle: {
    fontSize: "13px",
    color: "#4a9a6a",
    marginBottom: "10px",
    fontWeight: 600,
  },
  calcCard: {
    background: "#0d150d",
    border: "1px solid #1a3a2a",
    borderRadius: "12px",
    padding: "16px",
  },
  calcRow: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "14px",
  },
  calcInput: {
    flex: 1,
    padding: "10px 14px",
    borderRadius: "10px",
    border: "1px solid #1a3a2a",
    background: "#161f16",
    color: "#e8f5e8",
    fontSize: "18px",
    fontFamily: "monospace",
    outline: "none",
  },
  calcUnit: {
    color: "#1D9E75",
    fontWeight: 700,
    fontSize: "16px",
    fontFamily: "monospace",
  },
  calcResult: {
    background: "#111811",
    borderRadius: "8px",
    padding: "12px",
  },
  calcResultRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "4px 0",
  },
  calcResultLabel: { fontSize: "12px", color: "#4a7a4a" },
  calcResultValue: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#e8f5e8",
    fontFamily: "monospace",
  },
  calcDivider: { height: "1px", background: "#1a3a2a", margin: "8px 0" },
  infoCard: {
    background: "#0d150d",
    border: "1px solid #1a3a2a",
    borderRadius: "12px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  infoRow: { display: "flex", gap: "12px", alignItems: "flex-start" },
  infoIcon: {
    fontSize: "16px",
    flexShrink: 0,
    marginTop: "2px",
    color: "#1D9E75",
    fontWeight: 700,
  },
  infoTitle: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#e8f5e8",
    marginBottom: "2px",
  },
  infoDesc: { fontSize: "12px", color: "#4a7a4a", lineHeight: 1.5 },
  applyBtn: {
    display: "block",
    textAlign: "center",
    padding: "12px",
    borderRadius: "10px",
    background: "#1D9E75",
    color: "white",
    fontSize: "14px",
    fontWeight: 600,
    textDecoration: "none",
    marginTop: "4px",
  },
  footer: {
    textAlign: "center",
    fontSize: "11px",
    color: "#2a4a2a",
    padding: "16px 0",
  },
};
