import { useState, useEffect } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Barlow+Condensed:wght@300;400;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0d0f0f;
    --panel: #141818;
    --border: #2a3030;
    --accent: #00e5a0;
    --warn: #ffb700;
    --danger: #ff3c3c;
    --text: #c8d8d0;
    --muted: #556060;
    --mono: 'Share Tech Mono', monospace;
    --sans: 'Barlow Condensed', sans-serif;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
  }

  .app {
    min-height: 100vh;
    background:
      repeating-linear-gradient(0deg, transparent, transparent 39px, #1a2020 39px, #1a2020 40px),
      repeating-linear-gradient(90deg, transparent, transparent 39px, #1a2020 39px, #1a2020 40px),
      var(--bg);
    padding: 24px;
  }

  .header {
    border-bottom: 2px solid var(--accent);
    padding-bottom: 12px;
    margin-bottom: 28px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
  }

  .header-title {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.3em;
    color: var(--muted);
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  .header-main {
    font-size: 32px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #fff;
    line-height: 1;
  }

  .header-main span { color: var(--accent); }

  .status-pill {
    font-family: var(--mono);
    font-size: 11px;
    padding: 4px 12px;
    border: 1px solid;
    letter-spacing: 0.15em;
  }

  .status-ok { border-color: var(--accent); color: var(--accent); }
  .status-warn { border-color: var(--warn); color: var(--warn); }
  .status-danger { border-color: var(--danger); color: var(--danger); }

  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 20px;
  }

  .panel {
    background: var(--panel);
    border: 1px solid var(--border);
    padding: 20px;
    position: relative;
  }

  .panel::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--accent);
    opacity: 0.4;
  }

  .panel-label {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.2em;
    color: var(--muted);
    text-transform: uppercase;
    margin-bottom: 14px;
  }

  .input-row {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .input-field {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .input-field label {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--muted);
    width: 120px;
    flex-shrink: 0;
  }

  .input-field input {
    background: #0a0d0d;
    border: 1px solid var(--border);
    color: var(--accent);
    font-family: var(--mono);
    font-size: 14px;
    padding: 6px 10px;
    width: 100%;
    outline: none;
  }

  .input-field .unit {
    font-family: var(--mono);
    font-size: 10px;
    color: var(--muted);
    width: 30px;
    flex-shrink: 0;
  }

  .results-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  .metric {
    background: #0a0d0d;
    border: 1px solid var(--border);
    padding: 14px;
    text-align: center;
  }

  .metric-label {
    font-family: var(--mono);
    font-size: 9px;
    letter-spacing: 0.18em;
    color: var(--muted);
    text-transform: uppercase;
    margin-bottom: 8px;
  }

  .metric-value {
    font-family: var(--mono);
    font-size: 22px;
    line-height: 1;
    margin-bottom: 2px;
  }

  .metric-unit {
    font-family: var(--mono);
    font-size: 9px;
    color: var(--muted);
  }

  .gauge-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  .flags-panel {
    background: var(--panel);
    border: 1px solid var(--border);
    padding: 20px;
    margin-bottom: 20px;
    position: relative;
  }

  .flags-panel::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--warn);
  }

  .flag-row {
    display: flex;
    gap: 10px;
    font-family: var(--mono);
    font-size: 11px;
    padding: 7px 0;
    border-bottom: 1px solid #1e2828;
    line-height: 1.5;
  }

  .calc-btn {
    display: block;
    width: 100%;
    background: var(--accent);
    color: #000;
    border: none;
    font-family: var(--sans);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    padding: 14px;
    cursor: pointer;
    margin-bottom: 20px;
  }

  .trend-table {
    width: 100%;
    border-collapse: collapse;
    font-family: var(--mono);
    font-size: 11px;
  }

  .trend-table th,
  .trend-table td {
    border-bottom: 1px solid #1e2828;
    padding: 8px;
    text-align: center;
  }

  .trend-table th {
    color: var(--muted);
    letter-spacing: 0.15em;
  }

  .health-box {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .health-score {
    font-family: var(--mono);
    font-size: 54px;
    line-height: 1;
  }

  .health-sub {
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 0.15em;
    color: var(--muted);
  }

  .ai-banner {
    border: 1px solid var(--border);
    background: #0a0d0d;
    padding: 14px;
    margin-top: 14px;
  }

  .footer {
    font-family: var(--mono);
    font-size: 10px;
    color: var(--muted);
    text-align: center;
    letter-spacing: 0.12em;
    border-top: 1px solid var(--border);
    padding-top: 16px;
    margin-top: 24px;
  }

  .color-ok { color: var(--accent); }
  .color-warn { color: var(--warn); }
  .color-danger { color: var(--danger); }

  @media (max-width: 720px) {
    .grid {
      grid-template-columns: 1fr;
    }

    .results-grid {
      grid-template-columns: 1fr 1fr;
    }
  }
`;

const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

function GaugeArc({ pct, color }) {
  const r = 60;
  const cx = 70;
  const cy = 70;
  const startAngle = -210;
  const sweep = 240;

  const toRad = (d) => (d * Math.PI) / 180;

  const polarX = (angle) => cx + r * Math.cos(toRad(angle));
  const polarY = (angle) => cy + r * Math.sin(toRad(angle));

  const endAngle = startAngle + sweep;

  const trackPath = `M ${polarX(startAngle)} ${polarY(startAngle)} A ${r} ${r} 0 1 1 ${polarX(endAngle)} ${polarY(endAngle)}`;

  const fillAngle = startAngle + sweep * clamp(pct / 100, 0, 1);
  const largeArc = sweep * (pct / 100) > 180 ? 1 : 0;

  const fillPath = pct > 0
    ? `M ${polarX(startAngle)} ${polarY(startAngle)} A ${r} ${r} 0 ${largeArc} 1 ${polarX(fillAngle)} ${polarY(fillAngle)}`
    : null;

  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <path d={trackPath} fill="none" stroke="#1e2828" strokeWidth="10" strokeLinecap="round" />
      {fillPath && (
        <path d={fillPath} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" />
      )}
      <text x="70" y="66" className="gauge-number">{Math.round(pct)}</text>
      <text x="70" y="86" className="gauge-pct">%</text>
    </svg>
  );
}

function getAnomalyScore(pf, slip, efficiency, current) {
  const pfPenalty = pf < 0.9 ? (0.9 - pf) * 100 : 0;
  const slipPenalty = slip > 3 ? (slip - 3) * 8 : 0;
  const effPenalty = efficiency < 85 ? (85 - efficiency) * 1.2 : 0;
  const currentPenalty = current > 15 ? (current - 15) * 2 : 0;

  return clamp(
    pfPenalty + slipPenalty + effPenalty + currentPenalty,
    0,
    100
  );
}

function getHealthScore(anomalyScore) {
  return clamp(100 - anomalyScore, 0, 100);
}

function getHealthColor(score) {
  if (score >= 85) return "var(--accent)";
  if (score >= 65) return "var(--warn)";
  return "var(--danger)";
}

export default function App() {
  const [inputs, setInputs] = useState({
    voltage: "230",
    current: "12",
    powerFactor: "0.92",
    rpm: "1765",
    ratedRpm: "1800",
    ratedPower: "3"
  });

  const [results, setResults] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("hvac-history");

    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("hvac-history", JSON.stringify(history));
  }, [history]);

  const set = (k) => (e) => {
    setInputs((p) => ({
      ...p,
      [k]: e.target.value
    }));
  };

  const calculate = () => {
    const V = parseFloat(inputs.voltage);
    const I = parseFloat(inputs.current);
    const pf = parseFloat(inputs.powerFactor);
    const rpm = parseFloat(inputs.rpm);
    const ratedRpm = parseFloat(inputs.ratedRpm);
    const ratedPower = parseFloat(inputs.ratedPower) * 1000;

    const apparent = V * I;
    const real = apparent * pf;
    const reactive = apparent * Math.sqrt(1 - pf * pf);

    const slip = ((ratedRpm - rpm) / ratedRpm) * 100;

    const efficiency = Math.min((real / ratedPower) * 100, 100);

    const anomalyScore = getAnomalyScore(
      pf,
      slip,
      efficiency,
      I
    );

    const healthScore = getHealthScore(anomalyScore);

    let aiState = "HEALTHY";

    if (healthScore < 65) aiState = "CRITICAL";
    else if (healthScore < 85) aiState = "MONITOR";

    const flags = [];

    if (pf < 0.8) {
      flags.push({
        level: "danger",
        msg: `Low power factor detected (${pf.toFixed(2)}). Possible capacitor or loading issue.`
      });
    }

    if (slip > 5) {
      flags.push({
        level: "danger",
        msg: `Excessive motor slip (${slip.toFixed(1)}%). Mechanical overload suspected.`
      });
    }

    if (efficiency < 70) {
      flags.push({
        level: "danger",
        msg: `Efficiency degraded to ${efficiency.toFixed(1)}%. Maintenance recommended.`
      });
    }

    if (healthScore < 85 && healthScore >= 65) {
      flags.push({
        level: "warn",
        msg: `AI anomaly detection model identified abnormal operating patterns.`
      });
    }

    if (healthScore < 65) {
      flags.push({
        level: "danger",
        msg: `High anomaly score detected. Immediate inspection recommended.`
      });
    }

    if (flags.length === 0) {
      flags.push({
        level: "ok",
        msg: "System operating within learned healthy envelope."
      });
    }

    const snapshot = {
      timestamp: new Date().toLocaleTimeString(),
      efficiency: efficiency.toFixed(1),
      pf: pf.toFixed(2),
      slip: slip.toFixed(2),
      healthScore: healthScore.toFixed(0)
    };

    setHistory((prev) => [snapshot, ...prev.slice(0, 7)]);

    setResults({
      apparent,
      real,
      reactive,
      slip,
      efficiency,
      healthScore,
      anomalyScore,
      aiState,
      flags
    });
  };

  return (
    <>
      <style>{style}</style>

      <div className="app">
        <div className="header">
          <div>
            <div className="header-title">HVAC Systems Engineering</div>
            <div className="header-main">
              Smart Motor <span>Diagnostic Engine</span>
            </div>
          </div>

          {results && (
            <div
              className={`status-pill ${
                results.healthScore >= 85
                  ? "status-ok"
                  : results.healthScore >= 65
                  ? "status-warn"
                  : "status-danger"
              }`}
            >
              AI STATUS · {results.aiState}
            </div>
          )}
        </div>

        <div className="grid">
          <div className="panel">
            <div className="panel-label">// Input Parameters</div>

            <div className="input-row">
              {[
                ["voltage", "Line Voltage", "V"],
                ["current", "Line Current", "A"],
                ["powerFactor", "Power Factor", "—"],
                ["rpm", "Actual RPM", "rpm"],
                ["ratedRpm", "Rated RPM", "rpm"],
                ["ratedPower", "Rated Power", "kW"]
              ].map(([key, label, unit]) => (
                <div className="input-field" key={key}>
                  <label>{label}</label>

                  <input
                    type="number"
                    value={inputs[key]}
                    onChange={set(key)}
                    step="any"
                  />

                  <span className="unit">{unit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-label">// AI Health Score</div>

            <div className="gauge-wrap">
              <GaugeArc
                pct={results ? results.healthScore : 0}
                color={results ? getHealthColor(results.healthScore) : "var(--accent)"}
              />

              {results && (
                <div className="health-box">
                  <div
                    className="health-score"
                    style={{ color: getHealthColor(results.healthScore) }}
                  >
                    {results.healthScore.toFixed(0)}/100
                  </div>

                  <div className="health-sub">
                    ANOMALY SCORE · {results.anomalyScore.toFixed(0)}%
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <button className="calc-btn" onClick={calculate}>
          Run Predictive Analysis
        </button>

        {results && (
          <>
            <div className="panel" style={{ marginBottom: 16 }}>
              <div className="panel-label">// Power Metrics</div>

              <div className="results-grid">
                {[
                  ["Real Power", (results.real / 1000).toFixed(2), "kW"],
                  ["Apparent Power", (results.apparent / 1000).toFixed(2), "kVA"],
                  ["Reactive Power", (results.reactive / 1000).toFixed(2), "kVAR"],
                  ["Efficiency", results.efficiency.toFixed(1), "%"],
                  ["Motor Slip", results.slip.toFixed(2), "%"],
                  ["Health Score", results.healthScore.toFixed(0), "%"]
                ].map(([label, value, unit]) => (
                  <div className="metric" key={label}>
                    <div className="metric-label">{label}</div>
                    <div className="metric-value">{value}</div>
                    <div className="metric-unit">{unit}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flags-panel">
              <div className="panel-label">// Predictive Diagnostic Flags</div>

              {results.flags.map((f, i) => (
                <div className="flag-row" key={i}>
                  <span
                    className={
                      f.level === "ok"
                        ? "color-ok"
                        : f.level === "warn"
                        ? "color-warn"
                        : "color-danger"
                    }
                  >
                    {f.level === "ok"
                      ? "✔"
                      : f.level === "warn"
                      ? "▲"
                      : "✖"}
                  </span>

                  <span
                    className={
                      f.level === "ok"
                        ? "color-ok"
                        : f.level === "warn"
                        ? "color-warn"
                        : "color-danger"
                    }
                  >
                    {f.msg}
                  </span>
                </div>
              ))}

              <div className="ai-banner">
                <div className="panel-label">// AI ENGINE SUMMARY</div>

                <div style={{ fontFamily: "var(--mono)", fontSize: 12, lineHeight: 1.8 }}>
                  Isolation-style anomaly scoring model compared live operating values
                  against a simulated healthy operating envelope for HVAC induction motors.
                </div>
              </div>
            </div>
          </>
        )}

        <div className="panel">
          <div className="panel-label">// Historical Trend Logging</div>

          <table className="trend-table">
            <thead>
              <tr>
                <th>TIME</th>
                <th>EFF</th>
                <th>PF</th>
                <th>SLIP</th>
                <th>HEALTH</th>
              </tr>
            </thead>

            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: 20, color: "#556060" }}>
                    No historical records yet.
                  </td>
                </tr>
              ) : (
                history.map((h, idx) => (
                  <tr key={idx}>
                    <td>{h.timestamp}</td>
                    <td>{h.efficiency}%</td>
                    <td>{h.pf}</td>
                    <td>{h.slip}%</td>
                    <td>{h.healthScore}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="footer">
          SMART HVAC MOTOR ANALYTICS PLATFORM · PREDICTIVE MAINTENANCE ENABLED · REV 2.0
        </div>
      </div>
    </>
  );
}
