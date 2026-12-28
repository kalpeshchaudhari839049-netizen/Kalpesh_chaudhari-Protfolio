"use client";

import { useEffect, useState } from "react";
import { Check, Moon, Palette, Sun } from "lucide-react";
import {
  accentOptions,
  applyThemePreferences,
  defaultThemePreferences,
  isHexColor,
  readThemePreferences,
  type ThemePreferences,
} from "../theme";

export default function ThemeCustomizer() {
  const [preferences, setPreferences] = useState(defaultThemePreferences);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedPreferences = readThemePreferences();
    setPreferences(savedPreferences);
    applyThemePreferences(savedPreferences);
  }, []);

  function updatePreferences(nextPreferences: ThemePreferences) {
    setPreferences(nextPreferences);
    applyThemePreferences(nextPreferences);
  }

  function chooseCustomAccent(value: string) {
    if (!isHexColor(value)) return;
    updatePreferences({
      ...preferences,
      accent: "custom",
      customAccent: value,
    });
  }

  return (
    <div className="theme-customizer">
      <section
        aria-label="Appearance settings"
        className="theme-panel"
        hidden={!isOpen}
        id="theme-panel"
      >
          <div className="theme-panel-heading">
            <div>
              <p className="theme-panel-kicker">PERSONALIZE</p>
              <h2>Appearance</h2>
            </div>
            <Palette size={17} aria-hidden="true" />
          </div>

          <div className="theme-control-group">
            <span className="theme-control-label">Accent color</span>
            <div className="theme-swatches" role="group" aria-label="Choose an accent color">
              {accentOptions.map((option) => (
                <button
                  aria-label={`${option.name} accent`}
                  aria-pressed={preferences.accent === option.value}
                  className="theme-swatch"
                  data-accent-option={option.value}
                  key={option.value}
                  onClick={() => updatePreferences({
                    ...preferences,
                    accent: option.value,
                  })}
                  title={`${option.name} accent`}
                  type="button"
                >
                  {preferences.accent === option.value && <Check size={14} aria-hidden="true" />}
                </button>
              ))}
              <label
                aria-label="Choose a custom accent color"
                className={`theme-swatch theme-custom-swatch${preferences.accent === "custom" ? " is-selected" : ""}`}
                style={{ backgroundColor: preferences.customAccent }}
                title="Custom accent"
              >
                <input
                  aria-label="Custom accent color"
                  onChange={(event) => chooseCustomAccent(event.currentTarget.value)}
                  type="color"
                  value={preferences.customAccent}
                />
                {preferences.accent === "custom" && <Check size={14} aria-hidden="true" />}
              </label>
            </div>
          </div>

          <div className="theme-control-group">
            <span className="theme-control-label">Color mode</span>
            <div className="theme-mode-options" role="group" aria-label="Choose a color mode">
              <button
                aria-pressed={preferences.mode === "dark"}
                className="theme-mode-button"
                onClick={() => updatePreferences({ ...preferences, mode: "dark" })}
                type="button"
              >
                <Moon size={15} aria-hidden="true" /> Dark
              </button>
              <button
                aria-pressed={preferences.mode === "light"}
                className="theme-mode-button"
                onClick={() => updatePreferences({ ...preferences, mode: "light" })}
                type="button"
              >
                <Sun size={15} aria-hidden="true" /> Light
              </button>
            </div>
          </div>
      </section>
      <button
        aria-controls="theme-panel"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close appearance settings" : "Open appearance settings"}
        className="theme-toggle"
        onClick={() => setIsOpen((open) => !open)}
        title="Customize colors"
        type="button"
      >
        <Palette size={20} aria-hidden="true" />
      </button>
    </div>
  );
}
