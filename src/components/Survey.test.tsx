import { render, screen, fireEvent } from "@testing-library/react";
import Survey from "./Survey";

describe("Survey", () => {
  test("flujo completo de la encuesta", () => {
    render(<Survey />);

    // Verifica que existen las 5 opciones
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(5);

    // Seleccionar la opción ""
    const radio = screen.getByLabelText("4");
    fireEvent.click(radio);
    expect(radio).toBeChecked();

    // Enviar respuesta
    fireEvent.click(screen.getByRole("button", { name: /Enviar/i }));

    // Confirmación
    expect(screen.getByText("¡Gracias por tu respuesta!")).toBeInTheDocument();
    expect(screen.getByText("Tu puntuación: 4")).toBeInTheDocument();
  });
});
