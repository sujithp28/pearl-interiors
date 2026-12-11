import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CostEstimator from "./CostEstimator";

test("villa shows luxury range and WhatsApp quote carries choices", async () => {
  render(<CostEstimator />);
  await userEvent.click(screen.getByRole("button", { name: "Villa" }));
  await userEvent.click(screen.getByRole("button", { name: /False Ceiling/ }));
  expect(screen.getByText("₹7L+")).toBeInTheDocument();
  const href = decodeURIComponent(
    screen.getByRole("link", { name: /Exact Quote/ }).getAttribute("href")!
  );
  expect(href).toContain("Home: Villa (Luxury package");
  expect(href).toContain("False Ceiling");
});
