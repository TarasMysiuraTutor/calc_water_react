import { useState } from "react";
import { useI18n } from "../hooks/useI18n";
import { Water, fmt, toCelsius, toMPa } from "../utils/water";

function ResultRow({ label, value, unit }) {
  return (
    <div className="sat-row">
      <span className="sat-label">{label}</span>
      <span className="sat-value">{value}</span>
      <span className="sat-unit">{unit}</span>
    </div>
  );
}

export default function SaturatedSteamPanel() {
  const { t } = useI18n();
  const [tempInput, setTempInput] = useState("100");
  const [pressureInput, setPressureInput] = useState("0.101325");
  const [tempUnit, setTempUnit] = useState("C");
  const [pressureUnit, setPressureUnit] = useState("MPa");
  const [mode, setMode] = useState("temp");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const calcByTemp = () => {
    setError("");
    const raw = parseFloat(tempInput.replace(",", "."));
    if (Number.isNaN(raw)) {
      setError(t("err.notNumber"));
      return;
    }
    const T = toCelsius(raw, tempUnit);
    if (T < 0.01 || T > 370) {
      setError(t("sat.err.tempRange"));
      return;
    }
    setResult(Water.saturatedSteamByTemp(T));
  };

  const calcByPressure = () => {
    setError("");
    const raw = parseFloat(pressureInput.replace(",", "."));
    if (Number.isNaN(raw)) {
      setError(t("err.notNumber"));
      return;
    }
    const pMPa = toMPa(raw, pressureUnit);
    if (pMPa < 0.001 || pMPa > 22.064) {
      setError(t("sat.err.pressureRange"));
      return;
    }
    setResult(Water.saturatedSteamByPressure(pMPa));
  };

  const tempUnitLabel = tempUnit === "C" ? "°C" : tempUnit === "K" ? "K" : "°F";

  return (
    <section className="sat-card animate-in">
      <div className="sat-head">
        <h3 className="sat-title">{t("sat.title")}</h3>
        <div className="sat-mode">
          <button
            type="button"
            className={`sat-mode-btn ${mode === "temp" ? "active" : ""}`}
            onClick={() => setMode("temp")}
          >
            {t("sat.tabByTemp")}
          </button>
          <button
            type="button"
            className={`sat-mode-btn ${mode === "pressure" ? "active" : ""}`}
            onClick={() => setMode("pressure")}
          >
            {t("sat.tabByPressure")}
          </button>
        </div>
      </div>

      {mode === "temp" ? (
        <div className="sat-body">
          <div className="input-row sat-input-row">
            <div>
              <label className="field-label" htmlFor="satTempInput">
                {t("sat.inputTemp")}
              </label>
              <div className="input-group">
                <input
                  id="satTempInput"
                  className="temp-input"
                  type="number"
                  step="0.1"
                  value={tempInput}
                  onChange={(e) => setTempInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && calcByTemp()}
                />
                <span className="input-unit">{tempUnitLabel}</span>
              </div>
            </div>
            <div>
              <label className="field-label">{t("input.unitsLabel")}</label>
              <div className="unit-toggle">
                {["C", "K", "F"].map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    className={`unit-btn ${tempUnit === unit ? "active" : ""}`}
                    onClick={() => setTempUnit(unit)}
                    data-unit={unit}
                  >
                    {unit === "C" ? "°C" : unit === "K" ? "K" : "°F"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="field-label">&nbsp;</label>
              <button type="button" className="btn-calc" onClick={calcByTemp}>
                {t("sat.calcByTemp")}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="sat-body">
          <div className="input-row sat-input-row">
            <div>
              <label className="field-label" htmlFor="satPressureInput">
                {t("sat.inputPressure")}
              </label>
              <div className="input-group">
                <input
                  id="satPressureInput"
                  className="temp-input"
                  type="number"
                  step="0.001"
                  value={pressureInput}
                  onChange={(e) => setPressureInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && calcByPressure()}
                />
                <span className="input-unit">{pressureUnit}</span>
              </div>
            </div>
            <div>
              <label className="field-label">{t("input.unitsLabel")}</label>
              <div className="unit-toggle">
                {["MPa", "kPa", "bar", "atm"].map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    className={`punit-btn ${pressureUnit === unit ? "active" : ""}`}
                    onClick={() => setPressureUnit(unit)}
                    data-punit={unit}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="field-label">&nbsp;</label>
              <button type="button" className="btn-calc" onClick={calcByPressure}>
                {t("sat.calcByPressure")}
              </button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="error-banner" style={{ display: "block" }}>
          {error}
        </div>
      )}

      {result && (
        <div className="sat-grid">
          <ResultRow label={t("results.tsatLabel")} value={fmt(result.TsatC, 3)} unit="°C" />
          <ResultRow label={t("results.pressureLabel")} value={fmt(result.pMPa, 6)} unit="MPa" />
          <ResultRow label={t("sat.rho_g")} value={fmt(result.rho_g, 5)} unit={t("unit.density")} />
          <ResultRow label={t("sat.v_g")} value={fmt(result.v_g, 5)} unit={t("unit.v")} />
          <ResultRow label={t("sat.h_g")} value={fmt(result.h_g, 3)} unit={t("unit.h")} />
          <ResultRow label={t("sat.h_fg")} value={fmt(result.h_fg, 3)} unit={t("unit.hfg")} />
          <ResultRow label={t("sat.cp_g")} value={fmt(result.cp_g, 2)} unit={t("unit.cp")} />
          <ResultRow label={t("sat.mu_g")} value={fmt(result.mu_g, 7)} unit={t("unit.mu")} />
          <ResultRow label={t("sat.lambda_g")} value={fmt(result.lambda_g, 5)} unit={t("unit.lambda")} />
          <ResultRow label={t("sat.x")} value={fmt(result.x, 3)} unit="-" />
        </div>
      )}
    </section>
  );
}
