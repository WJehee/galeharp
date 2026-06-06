// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Mock Howler so the test never touches real Web Audio.
vi.mock("howler", () => {
  class Howl {
    play() {}
    stop() {}
    pause() {}
    unload() {}
    fade() {}
    once() {}
    volume() {
      return 0;
    }
  }
  return { Howl };
});

import { App } from "./App";

describe("App (end-to-end wiring)", () => {
  beforeEach(() => {
    localStorage.clear();
  });
  afterEach(() => {
    localStorage.clear();
  });

  it("shows the starting event and an auto-matched soundscape", () => {
    render(<App />);
    // Weather starts at cell 10, "Light Rain" (the current-event heading).
    expect(screen.getByRole("heading", { name: /Light Rain/ })).toBeDefined();
    // The auto-mixer matched at least one sound for the starting event.
    expect(screen.getByText("Now playing")).toBeDefined();
    expect(screen.queryByText("No sounds matched this event.")).toBeNull();
    // The matched soundscape includes the "Light Rain" ambient sound.
    expect(screen.getAllByText("Light Rain").length).toBeGreaterThanOrEqual(2);
  });

  it("rolls the dice and reports an outcome", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Roll 2d6/ }));
    expect(screen.getByText(/Rolled/)).toBeDefined();
  });

  it("opens the editor and can cancel back to the runner", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(screen.getByText("Click a cell to edit it.")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByText("Now playing")).toBeDefined();
  });
});
