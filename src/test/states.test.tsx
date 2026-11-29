import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ExperienceCard from "../components/experienceCard/ExperienceCard";
import Headroom from "../components/headroom/Headroom";
import Reveal from "../components/reveal/Reveal";
import Main from "../containers/Main";
import Profile from "../containers/profile/Profile";
import Top from "../containers/topbutton/Top";
import { workExperiences } from "../portfolio";
import { revealAll } from "./setup";

vi.mock("colorthief", () => ({
  getColorSync: () => ({ array: () => [1, 2, 3] }),
}));

const scrollTo = (y: number) =>
  act(() => {
    document.documentElement.scrollTop = y;
    window.scrollY = y;
    window.dispatchEvent(new Event("scroll"));
  });

beforeEach(() => {
  scrollTo(0);
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "log").mockImplementation(() => {});
});

describe("page", () => {
  it("renders every visible section", () => {
    render(<Main />);
    for (const heading of ["What do I know?", "Education", "Experiences", "Projects"]) {
      expect(screen.getByRole("heading", { name: heading })).toBeTruthy();
    }
    expect(screen.getByText("Oct 2024 - Present")).toBeTruthy();
  });
});

describe("Profile", () => {
  it("shows the contact section when profile.json is unavailable", async () => {
    render(<Profile />);
    await waitFor(() => expect(console.error).toHaveBeenCalled());
    expect(screen.getByRole("link", { name: /@gmail/ })).toBeTruthy();
    expect(screen.queryByText("Reach Out to me!")).toBeNull();
  });

  it("shows the GitHub profile card when profile.json loads", async () => {
    const user = { bio: "A bio", location: "Charlotte NC", avatarUrl: "a.png", name: "N", isHireable: false };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: { user } }) }));
    render(<Profile />);
    expect(await screen.findByText("Reach Out to me!")).toBeTruthy();
  });
});

describe("Top button", () => {
  it("is hidden at the top, shown after scrolling, hidden again on return", () => {
    render(<Top />);
    const button = screen.getByTitle("Go to top");
    expect(button.style.visibility).toBe("hidden");
    scrollTo(200);
    expect(button.style.visibility).toBe("visible");
    scrollTo(0);
    expect(button.style.visibility).toBe("hidden");
  });

  it("scrolls to the top when clicked", () => {
    render(<Top />);
    scrollTo(200);
    fireEvent.click(screen.getByTitle("Go to top"));
    expect(document.documentElement.scrollTop).toBe(0);
  });
});

describe("Headroom", () => {
  it("unpins on scroll down, pins on scroll up, unfixes at the top", () => {
    const { container } = render(<Headroom>header</Headroom>);
    const inner = container.querySelector(".headroom") as HTMLElement;
    expect(inner.dataset.state).toBe("unfixed");
    scrollTo(300);
    expect(inner.dataset.state).toBe("unpinned");
    scrollTo(250);
    expect(inner.dataset.state).toBe("pinned");
    scrollTo(0);
    expect(inner.dataset.state).toBe("unfixed");
  });
});

describe("Reveal", () => {
  it("is hidden until scrolled into view, then animates", () => {
    render(<Reveal><div>content</div></Reveal>);
    const element = screen.getByText("content");
    expect(element.className).toContain("reveal-hidden");
    act(revealAll);
    expect(element.className).toContain("reveal-shown");
    expect(element.className).not.toContain("reveal-hidden");
  });
});

describe("ExperienceCard banner", () => {
  const card = workExperiences.experience[0];

  it("has no colour before the logo loads, then takes the logo's colour", () => {
    const { container } = render(<ExperienceCard cardInfo={card} />);
    const banner = container.querySelector(".experience-banner") as HTMLElement;
    expect(banner.style.background).toBe("");
    fireEvent.load(screen.getByAltText(card.company));
    expect(banner.style.background).toBe("rgb(1, 2, 3)");
  });

  it("colours the banner when the logo loaded before React attached", () => {
    vi.spyOn(HTMLImageElement.prototype, "complete", "get").mockReturnValue(true);
    vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get").mockReturnValue(10);
    const { container } = render(<ExperienceCard cardInfo={card} />);
    const banner = container.querySelector(".experience-banner") as HTMLElement;
    expect(banner.style.background).toBe("rgb(1, 2, 3)");
  });
});
