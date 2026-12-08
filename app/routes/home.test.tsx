import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { business } from "~/data/business";
import Home, { meta } from "./home";

describe("home route", () => {
  it("renders key one-page sections", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { name: /Honest Auto Repair in Gainesville/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Everyday repairs/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Deep Expertise with Mazda/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Popular American and Japanese makes/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /A local shop/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Recommended by Gainesville drivers/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Save Holton Automotive/i })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /Around the shop/i })).not.toBeInTheDocument();
  });

  it("renders mobile action bar actions", () => {
    render(<Home />);

    expect(screen.getAllByRole("link", { name: /Call Holton Automotive/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /Save Holton Automotive contact card/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /Get directions to Holton Automotive/i }).length).toBeGreaterThan(0);
    expect(screen.queryByRole("link", { name: /Call Now/i })).not.toBeInTheDocument();
  });

  it("opens mobile section navigation from the hamburger", () => {
    render(<Home />);

    const menuButton = screen.getByRole("button", { name: /Open menu/i });

    fireEvent.click(menuButton);

    expect(screen.getByRole("navigation", { name: /Mobile navigation/i })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Mazda Experts/i })[0]).toHaveAttribute("href", "#mazda-experts");
    expect(screen.getAllByRole("link", { name: /Models/i }).length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: /Close menu/i })).toHaveAttribute("aria-expanded", "true");
  });

  it("renders desktop QR save-contact card", () => {
    render(<Home />);

    expect(screen.getByLabelText("Save contact QR code")).toBeInTheDocument();
    expect(screen.getByText(/Scan this QR code/i)).toBeInTheDocument();
  });

  it("renders fixed weekday hours and Google review link", () => {
    render(<Home />);

    expect(screen.getAllByText("Monday-Friday, 8:00 AM-5:30 PM").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: business.websiteDisplay })).toHaveAttribute("href", business.websiteUrl);
    expect(screen.getByText(/Call, save Holton Automotive to your phone/i)).toBeInTheDocument();
    expect(screen.queryByText(/Call to confirm current hours/i)).not.toBeInTheDocument();

    const reviewLink = screen.getByRole("link", {
      name: "Leave Us a Five Star Review",
    });
    expect(reviewLink).toHaveAttribute(
      "href",
      "https://search.google.com/local/writereview?placeid=ChIJ5Ur9FXGk6IgR_gt2lTxHURQ",
    );
    expect(reviewLink).toHaveAttribute("target", "_blank");
    expect(reviewLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.queryByRole("button", { name: /Book an Appointment/i })).not.toBeInTheDocument();
  });

  it("opens and closes section background photos in a lightbox", () => {
    render(<Home />);

    expect(screen.queryByRole("button", { name: /View Photo/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Open Brake Service photo/i }));

    expect(screen.getByRole("dialog", { name: /Brake Service photo/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Close photo/i }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("lightboxes the second service photo background", () => {
    render(<Home />);

    fireEvent.click(screen.getByRole("button", { name: /Open Oil Service photo/i }));

    expect(screen.getByRole("dialog", { name: /Oil Service photo/i })).toBeInTheDocument();
  });

  it("renders JSON-LD with Monday-Friday, 8:00 AM-5:30 PM hours", () => {
    const { container } = render(<Home />);
    const scripts = container.querySelectorAll('script[type="application/ld+json"]');

    expect(scripts).toHaveLength(1);
    expect(JSON.parse(scripts[0].textContent!)).toMatchObject({
      "@context": "https://schema.org",
      "@type": "AutoRepair",
      name: business.name,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "17:30",
        },
      ],
    });
  });

  it("includes server metadata and uses configured OG image", () => {
    const tags = meta();

    expect(tags).toContainEqual({ title: business.seo.title });
    expect(tags).toContainEqual({ name: "description", content: business.seo.description });
    expect(tags).toContainEqual({ name: "robots", content: "index, follow" });
    expect(tags).toContainEqual({ tagName: "link", rel: "canonical", href: business.canonicalUrl });
    expect(tags).toContainEqual({ property: "og:url", content: business.canonicalUrl });
    expect(tags).toContainEqual({ property: "og:title", content: business.seo.title });
    expect(tags).toContainEqual({ property: "og:description", content: business.seo.description });
    expect(tags).toContainEqual({
      property: "og:image",
      content: new URL(business.ogImage.src, business.canonicalUrl).toString(),
    });
    expect(tags).toContainEqual({ property: "og:image:width", content: "1200" });
    expect(tags).toContainEqual({ property: "og:image:height", content: "630" });
    expect(tags).toContainEqual({ name: "twitter:card", content: "summary_large_image" });
    expect(tags).toContainEqual({
      name: "twitter:image",
      content: new URL(business.ogImage.src, business.canonicalUrl).toString(),
    });
  });
});
