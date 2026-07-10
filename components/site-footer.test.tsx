import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("renders the brand name and every footer column heading", () => {
    render(<SiteFooter />);

    expect(screen.getByText("OfficeJok")).toBeInTheDocument();

    const expectedHeadings = [
      "Produk",
      "Layanan",
      "Informasi",
      "Kontak",
      "Ikuti Kami",
    ];

    for (const heading of expectedHeadings) {
      expect(screen.getByText(heading)).toBeInTheDocument();
    }
  });
});
