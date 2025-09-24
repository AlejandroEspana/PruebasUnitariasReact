import { render, screen, fireEvent } from "@testing-library/react";
import RandomNumber from "./RandomNumber";

describe("RandomNumber", () => {
  test("muestra un número al hacer clic", () => {
    render(<RandomNumber />);
    const button = screen.getByRole("button", { name: /Generar número/i });

    fireEvent.click(button);

    // Debe aparecer el texto y un número
    expect(screen.getByText("Número generado")).toBeInTheDocument();
    const value = parseInt(screen.getByText(/\d+/).textContent || "0", 10);

    // Verifica rango [1, 100]
    expect(value).toBeGreaterThanOrEqual(1);
    expect(value).toBeLessThanOrEqual(100);
  });
});
