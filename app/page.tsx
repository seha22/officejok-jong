import { getHealthCheck } from "@/lib/insforge/health";

export default async function Home() {
  const health = await getHealthCheck();

  return (
    <section
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "var(--space-xxl) var(--space-xl)",
      }}
    >
      <h1
        style={{
          fontSize: "var(--fs-display-xl)",
          fontWeight: 500,
          color: "var(--ink)",
          marginBottom: "var(--space-sm)",
        }}
      >
        OfficeJok — Sarung Jok Custom Premium
      </h1>
      <p style={{ color: "var(--body)" }}>
        Koneksi InsForge: <strong>{health.status}</strong>
      </p>
    </section>
  );
}
