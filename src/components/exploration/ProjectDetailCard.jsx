import React from "react";

export default function ProjectDetailCard({ title, children }) {
  return (
    <section className="vault-detail-card" aria-label={title}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}
