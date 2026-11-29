import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

// jsdom has no IntersectionObserver. Tests call revealAll() to scroll everything into view.
export const observers = new Set<Callback>();
class FakeIntersectionObserver {
  constructor(private callback: Callback) {}
  observe() {
    observers.add(this.callback);
  }
  disconnect() {
    observers.delete(this.callback);
  }
}
export const revealAll = () =>
  [...observers].forEach((callback) => callback([{ isIntersecting: true }]));

vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);

afterEach(() => {
  cleanup();
  observers.clear();
});
