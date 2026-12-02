"use client";

import { useState } from "react";
import styles from "./lagoon.module.css";

export default function Lagoon() {
    const [paused, setPaused] = useState(false);

    return (
        <div className="overflow-hidden rounded-lg border border-foreground/15">
            <svg
                role="img"
                aria-label="A boat circles three respawning targets in a lagoon, away from the course and finish line."
                viewBox="0 0 480 290"
                className="block w-full"
                data-paused={paused}
            >
                <rect width="480" height="290" fill="#102b35" />
                <path d="M0 269 C140 273 147 33 315 40 H480" fill="none" stroke="#1e4652" strokeWidth="58" />
                <path
                    d="M0 269 C140 273 147 33 315 40 H480"
                    fill="none"
                    stroke="#82bac0"
                    strokeDasharray="5 9"
                    strokeWidth="2"
                />
                <path d="M425 16 V65" stroke="#f1eee0" strokeWidth="6" strokeDasharray="6 6" />
                <text x="421" y="90" textAnchor="middle" fill="#f1eee0" fontSize="15">
                    Finish
                </text>
                <circle cx="314" cy="180" r="89" fill="#19414a" />
                <circle cx="314" cy="180" r="70" fill="none" stroke="#82bac0" strokeDasharray="4 7" />
                <text x="314" y="185" textAnchor="middle" fill="#d2e8e9" fontSize="16">
                    Lagoon
                </text>
                <g fill="#f9c56e">
                    <circle className={styles.target} cx="314" cy="110" r="7" />
                    <circle className={styles.target} cx="375" cy="215" r="7" style={{ animationDelay: "2s" }} />
                    <circle className={styles.target} cx="253" cy="215" r="7" style={{ animationDelay: "4s" }} />
                </g>
                <g className={styles.boat}>
                    <path d="M288 110h13m-9-5h10m-10 10h10" stroke="#9ac9d3" strokeLinecap="round" />
                    <path d="M303 103h12l12 7-12 7h-12z" fill="#fff5e4" stroke="#102b35" strokeWidth="2" />
                </g>
            </svg>
            <div className={styles.controls}>
                <button type="button" className="underline underline-offset-4" onClick={() => setPaused(!paused)}>
                    {paused ? "Play animation" : "Pause animation"}
                </button>
            </div>
        </div>
    );
}
