import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import LoginPage from "./LoginPage";

function renderLoginFlow() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/items" element={<div>Main Page Content</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );
}

describe("LoginPage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("shows validation error when submitting an invalid phone number", async () => {
    const user = userEvent.setup();
    renderLoginFlow();

    const input = screen.getByLabelText(/phone number/i);
    await user.type(input, "0123456789");
    await user.click(screen.getByRole("button", { name: /^login$/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/\+254/i);
    expect(window.localStorage.getItem("youbloom_auth_phone")).toBeNull();
  });

  test("logs in with valid +254712345678 number, persists in localStorage, and navigates", async () => {
    const user = userEvent.setup();
    renderLoginFlow();

    const input = screen.getByLabelText(/phone number/i);
    await user.type(input, "+254712345678");
    await user.click(screen.getByRole("button", { name: /^login$/i }));

    expect(await screen.findByText(/main page content/i)).toBeInTheDocument();
    expect(window.localStorage.getItem("youbloom_auth_phone")).toBe(
      "+254712345678",
    );
  });
});
