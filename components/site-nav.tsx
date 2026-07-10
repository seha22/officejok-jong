import Link from "next/link";

const NAV = [
  { label: "Produk", href: "/produk" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontak", href: "/kontak" },
] as const;

export function SiteNav() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: 64,
        display: "flex",
        alignItems: "center",
        padding: "0 var(--space-xl)",
        boxSizing: "border-box",
        fontFamily: "var(--font-sans)",
        background: "var(--canvas)",
        borderBottom: "1px solid var(--hairline)",
      }}
    >
      <Link
        href="/"
        style={{
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: "2.5px",
          textTransform: "uppercase",
          color: "var(--primary)",
          flexShrink: 0,
        }}
      >
        OfficeJok
      </Link>
      <div
        style={{
          display: "flex",
          gap: "var(--space-md)",
          flex: 1,
          justifyContent: "center",
        }}
      >
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            style={{
              fontSize: "var(--fs-nav)",
              fontWeight: 600,
              letterSpacing: "var(--ls-nav)",
              textTransform: "uppercase",
              color: "var(--ink)",
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
