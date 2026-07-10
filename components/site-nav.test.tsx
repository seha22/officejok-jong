import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteNav } from "./site-nav";

describe("SiteNav", () => {
  it("renders the brand link and primary navigation links", () => {
    render(<SiteNav />);

    expect(screen.getByRole("link", { name: /officejok/i })).toHaveAttribute(
      "href",
      "/",
    );

    const expectedLinks: Array<[label: RegExp, href: string]> = [
      [/^produk$/i, "/produk"],
      [/^layanan$/i, "/layanan"],
      [/^portfolio$/i, "/portfolio"],
      [/^tentang kami$/i, "/tentang-kami"],
      [/^faq$/i, "/faq"],
      [/^kontak$/i, "/kontak"],
    ];

    for (const [label, href] of expectedLinks) {
      expect(screen.getByRole("link", { name: label })).toHaveAttribute(
        "href",
        href,
      );
    }
  });
});
