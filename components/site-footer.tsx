const COLUMNS = [
  {
    heading: "Produk",
    links: ["Kulit Premium", "Sport Edition", "Fabric Comfort", "Full Custom"],
  },
  {
    heading: "Layanan",
    links: [
      "Pembuatan Custom",
      "Jasa Pemasangan",
      "Konsultasi Material",
      "Perbaikan Jok",
    ],
  },
  {
    heading: "Informasi",
    links: ["Tentang Kami", "Portfolio", "FAQ", "Garansi Produk"],
  },
  {
    heading: "Kontak",
    links: ["0812-3456-7890", "info@officejok.id", "Senin–Sabtu 08–17 WIB"],
  },
  {
    heading: "Ikuti Kami",
    links: ["Instagram", "TikTok", "YouTube", "Facebook"],
  },
] as const;

export function SiteFooter() {
  return (
    <footer
      style={{
        background: "var(--canvas-elevated)",
        borderTop: "1px solid var(--hairline)",
        padding: "var(--space-xxl) var(--space-xl)",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: "2.5px",
          textTransform: "uppercase",
          color: "var(--primary)",
          marginBottom: "var(--space-lg)",
        }}
      >
        OfficeJok
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "var(--space-lg)",
        }}
      >
        {COLUMNS.map((column) => (
          <div key={column.heading}>
            <div
              style={{
                fontSize: "var(--fs-caption-upper)",
                fontWeight: 600,
                letterSpacing: "var(--ls-caption-upper)",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: "var(--space-xs)",
              }}
            >
              {column.heading}
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
              {column.links.map((link) => (
                <li
                  key={link}
                  style={{ fontSize: "var(--fs-body-sm)", color: "var(--body)" }}
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
