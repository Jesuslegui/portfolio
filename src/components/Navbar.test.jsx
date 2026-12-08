import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PortfolioProvider } from "../context/PortfolioContext";
import Navbar from "./Navbar";

afterEach(cleanup);

function renderNavbar() {
  return render(
    <PortfolioProvider>
      <Navbar />
    </PortfolioProvider>
  );
}

describe("Navbar", () => {
  it("switches the active profile to Jackeline", () => {
    renderNavbar();

    fireEvent.click(screen.getByRole("button", { name: "JG" }));

    expect(
      screen.getByRole("button", { name: "Ir al perfil" }).textContent
    ).toContain("Jackeline Garcia Toro");
  });

  it("switches navigation labels between Spanish and English", () => {
    renderNavbar();

    fireEvent.click(screen.getByRole("button", { name: "Switch to English" }));
    expect(screen.getByRole("button", { name: "Profile" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Cambiar a español" }));
    expect(screen.getByRole("button", { name: "Perfil" })).toBeTruthy();
  });
});
