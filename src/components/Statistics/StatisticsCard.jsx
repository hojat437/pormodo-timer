import React from "react";

export default function StatisticsCard({ label, value, detail, icon }) {
  return <article className="stat-card"><span className="stat-icon" aria-hidden="true">{icon}</span><p>{label}</p><strong>{value}</strong><small>{detail}</small></article>;
}
