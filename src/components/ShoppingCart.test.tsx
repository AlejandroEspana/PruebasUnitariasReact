import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ShoppingCart from "./ShoppingCart";

describe("ShoppingCart", () => {
  test("flujo completo del carrito", async () => {
    render(<ShoppingCart />);

    // El carrito inicia vacío
    expect(screen.getByText("El carrito está vacío")).toBeInTheDocument();
    expect(screen.getByText("Total: $0")).toBeInTheDocument();

    // Agregar un producto (Manzana $2)
    const addButtons = screen.getAllByRole("button", { name: /Agregar al carrito/i });
    fireEvent.click(addButtons[0]);

    await waitFor(() => {
      expect(screen.getByText("Total: $2")).toBeInTheDocument();
    });

    // Agregar otro producto (Banana $1)
    fireEvent.click(addButtons[1]);

    await waitFor(() => {
      expect(screen.getByText("Total: $3")).toBeInTheDocument();
    });

    // Eliminar la manzana
    const eliminarBtns = screen.getAllByRole("button", { name: /Eliminar/i });
    fireEvent.click(eliminarBtns[0]);


    await waitFor(() => {
      expect(screen.getByText("Total: $1")).toBeInTheDocument();
    });
  });
});
