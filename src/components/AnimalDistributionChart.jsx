"use client";

import React from "react";
import styles from "./AnimalDistributionChart.module.css";

const Y_TICKS = [
  "1.0",
  "0.9",
  "0.8",
  "0.7",
  "0.6",
  "0.5",
  "0.4",
  "0.3",
  "0.2",
  "0.1",
  "0",
];

export default function AnimalDistributionChart({
  legendLabel = "undefined",
  series = [],
}) {
  return (
    <div className={styles.chartContainer}>
      <div className={styles.plotArea}>
        <div className={styles.yAxis}>
          {Y_TICKS.map((tick) => (
            <span key={tick} className={styles.tickLabel}>
              {tick}
            </span>
          ))}
        </div>

        <div className={styles.gridLines}>
          {Y_TICKS.map((tick) => (
            <div key={tick} className={styles.gridRow} />
          ))}

          {series.length > 0 && (
            <div className={styles.barsOverlay}>
              {series.map((item) => (
                <div key={item.label} className={styles.barItem}>
                  <div
                    className={styles.barFill}
                    style={{ height: `${Math.min(item.percent || 0, 100)}%` }}
                    title={`${item.label}: ${item.value}`}
                  />
                  <span className={styles.barLabel}>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={styles.legend}>
        <span className={styles.legendSwatch} />
        <span className={styles.legendText}>{legendLabel}</span>
      </div>
    </div>
  );
}