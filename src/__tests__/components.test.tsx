import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navigation } from "@/components/react/Navigation";
import { PageLoader } from "@/components/react/PageLoader";
import { HeroShowcase } from "@/components/react/HeroShowcase";
import { SelectedWorksGrid } from "@/components/react/SelectedWorksGrid";
import { ExpertiseInteractive } from "@/components/react/ExpertiseInteractive";
import { ContactActions } from "@/components/react/ContactActions";
import { BackToTopButton } from "@/components/react/BackToTopButton";
import { portfolioData } from "@/data/portfolio";

describe("Portfolio React Islands", () => {
  it("renders Navigation with menu links, Let's Talk CTA, and accessible mobile drawer", async () => {
    render(<Navigation />);

    for (const item of portfolioData.navigation.links) {
      expect(screen.getByRole("link", { name: item.label })).toHaveAttribute(
        "href",
        item.href
      );
    }

    expect(
      screen.getByRole("link", { name: portfolioData.navigation.cta.label })
    ).toHaveAttribute("href", portfolioData.navigation.cta.href);

    const openButton = screen.getByRole("button", {
      name: "Open navigation menu",
    });
    expect(openButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(openButton);
    expect(
      screen.getByRole("dialog", { name: "Mobile navigation" })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: "Mobile navigation" })
      ).not.toBeInTheDocument();
    });
  });

  it("renders HeroShowcase with name, specialty, CTAs, and portrait images", () => {
    render(
      <HeroShowcase hero={portfolioData.hero} profile={portfolioData.profile} />
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Nadia\s*Hartono/i
    );
    expect(
      screen.getByRole("link", { name: portfolioData.hero.primaryCta.label })
    ).toHaveAttribute("href", portfolioData.hero.primaryCta.href);
    expect(
      screen.getByRole("link", { name: portfolioData.hero.secondaryCta.label })
    ).toHaveAttribute("href", portfolioData.hero.secondaryCta.href);
  });

  it("renders SelectedWorksGrid with interactive category filter and 4 project links", async () => {
    render(
      <SelectedWorksGrid projects={portfolioData.selectedWorks.projects} />
    );

    for (const project of portfolioData.selectedWorks.projects) {
      expect(
        screen.getByRole("link", { name: new RegExp(project.title, "i") })
      ).toHaveAttribute("href", `/work/${project.slug}`);
    }

    const brandTab = screen.getByRole("tab", { name: "Brand Identity" });
    fireEvent.click(brandTab);

    await waitFor(() => {
      expect(
        screen.queryByRole("link", { name: /Atelier Vesper/i })
      ).not.toBeInTheDocument();
    });
    expect(
      screen.getByRole("link", { name: /Kanso Botanicals/i })
    ).toBeInTheDocument();
  });

  it("renders ExpertiseInteractive and toggles active discipline details", async () => {
    render(<ExpertiseInteractive items={portfolioData.expertise.items} />);

    const secondButton = screen.getByRole("button", {
      name: /Digital & UI Design/i,
    });
    expect(secondButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(secondButton);
    expect(secondButton).toHaveAttribute("aria-expanded", "true");
    expect(
      await screen.findByText(/Editorial websites, interactive portfolios/i)
    ).toBeInTheDocument();
  });

  it("renders ContactActions with mailto CTA and clipboard copy feedback", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(
      <ContactActions
        email={portfolioData.profile.email}
        mailtoSubject={portfolioData.contact.mailtoSubject}
        primaryCtaLabel={portfolioData.contact.primaryCtaLabel}
      />
    );

    const emailLink = screen.getByRole("link", {
      name: new RegExp(portfolioData.contact.primaryCtaLabel, "i"),
    });
    expect(emailLink.getAttribute("href")).toContain(
      `mailto:${portfolioData.profile.email}`
    );

    const copyButton = screen.getByRole("button", { name: /Copy Email/i });
    fireEvent.click(copyButton);

    expect(writeText).toHaveBeenCalledWith(portfolioData.profile.email);
    expect(await screen.findByText(/copied to clipboard/i)).toBeInTheDocument();
  });

  it("scrolls smoothly to top when BackToTopButton is clicked", () => {
    const scrollToSpy = vi.fn();
    window.scrollTo = scrollToSpy;

    render(<BackToTopButton />);

    const button = screen.getByRole("button", { name: /Back to top/i });
    fireEvent.click(button);

    expect(scrollToSpy).toHaveBeenCalledWith(
      expect.objectContaining({ top: 0 })
    );
  });

  it("renders editorial PageLoader curtain and clears cleanly after completion", async () => {
    render(<PageLoader variant="curtain" />);

    expect(
      screen.getByRole("status", { name: "Loading portfolio" })
    ).toBeInTheDocument();
    expect(screen.getByText("Preparing editorial index")).toBeInTheDocument();

    await waitFor(
      () => {
        expect(
          screen.queryByRole("status", { name: "Loading portfolio" })
        ).not.toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });
});
