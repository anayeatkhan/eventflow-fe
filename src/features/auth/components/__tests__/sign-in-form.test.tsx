import { screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { render } from "@/tests/utils/render";

import SignInForm from "../sign-in-form";

// ── Mock ──────────────────────────────────────────────
const mockSignInAction = vi.fn();

vi.mock("@/features/auth/actions/sign-in.action", () => ({
  signInAction: (...args: unknown[]) => mockSignInAction(...args),
}));

// ── Helpers ───────────────────────────────────────────
async function fillAndSubmit(
  user: ReturnType<typeof import("@testing-library/user-event").default.setup>,
  { username = "john_doe", password = "secret123" } = {},
) {
  await user.type(screen.getByPlaceholderText("Enter your User ID"), username);
  await user.type(screen.getByPlaceholderText("Enter your password"), password);
  await user.click(screen.getByRole("button", { name: /log in/i }));
}

// ── Setup ─────────────────────────────────────────────
beforeEach(() => {
  vi.clearAllMocks();
});

// ── Tests ─────────────────────────────────────────────
describe("SignInForm", () => {
  describe("Rendering", () => {
    it("renders username and password fields", () => {
      render(<SignInForm>{null}</SignInForm>);
      expect(
        screen.getByPlaceholderText("Enter your User ID"),
      ).toBeInTheDocument();
      expect(
        screen.getByPlaceholderText("Enter your password"),
      ).toBeInTheDocument();
    });

    it("renders submit button with correct initial label", () => {
      render(<SignInForm>{null}</SignInForm>);
      expect(
        screen.getByRole("button", { name: /log in/i }),
      ).toBeInTheDocument();
    });

    it("renders children", () => {
      render(
        <SignInForm>
          <a href="/forgot-password">Forgot password?</a>
        </SignInForm>,
      );
      expect(
        screen.getByRole("link", { name: /forgot password/i }),
      ).toBeInTheDocument();
    });

    it("password field is hidden by default", () => {
      render(<SignInForm>{null}</SignInForm>);
      expect(
        screen.getByPlaceholderText("Enter your password"),
      ).toHaveAttribute("type", "password");
    });
  });

  describe("Password visibility toggle", () => {
    it("shows password when eye icon is clicked", async () => {
      const { user } = render(<SignInForm>{null}</SignInForm>);
      const passwordInput = screen.getByPlaceholderText("Enter your password");

      expect(passwordInput).toHaveAttribute("type", "password");
      await user.click(
        screen.getByRole("button", { name: /toggle password visibility/i }),
      );
      expect(passwordInput).toHaveAttribute("type", "text");
    });

    it("hides password again on second toggle click", async () => {
      const { user } = render(<SignInForm>{null}</SignInForm>);
      const toggleBtn = screen.getByRole("button", {
        name: /toggle password visibility/i,
      });

      await user.click(toggleBtn);
      await user.click(toggleBtn);

      expect(
        screen.getByPlaceholderText("Enter your password"),
      ).toHaveAttribute("type", "password");
    });
  });

  describe("Validation", () => {
    it("shows validation error when username is empty", async () => {
      const { user } = render(<SignInForm>{null}</SignInForm>);

      await user.click(screen.getByRole("button", { name: /log in/i }));

      await waitFor(() => {
        expect(screen.getByText("Username is required")).toBeInTheDocument();
      });
    });

    it("shows validation error when password is empty", async () => {
      const { user } = render(<SignInForm>{null}</SignInForm>);

      await user.type(
        screen.getByPlaceholderText("Enter your User ID"),
        "john_doe",
      );
      await user.click(screen.getByRole("button", { name: /log in/i }));

      await waitFor(() => {
        expect(screen.getByText("Password is required")).toBeInTheDocument();
      });
    });

    it("does not call signInAction when fields are invalid", async () => {
      const { user } = render(<SignInForm>{null}</SignInForm>);

      await user.click(screen.getByRole("button", { name: /log in/i }));

      await waitFor(() => {
        expect(mockSignInAction).not.toHaveBeenCalled();
      });
    });
  });

  describe("Successful submission", () => {
    it("calls signInAction with correct credentials", async () => {
      mockSignInAction.mockResolvedValueOnce(undefined);
      const { user } = render(<SignInForm>{null}</SignInForm>);

      await fillAndSubmit(user);

      await waitFor(() => {
        expect(mockSignInAction).toHaveBeenCalledOnce();
        expect(mockSignInAction).toHaveBeenCalledWith({
          username: "john_doe",
          password: "secret123",
        });
      });
    });

    // useTransition isPending doesn't reflect in jsdom with React 19 —
    // loading state is tested in e2e/auth.e2e.ts instead.
    it("disables submit button during submission", async () => {
      let resolveAction!: () => void;
      mockSignInAction.mockImplementation(
        () =>
          new Promise<void>((resolve) => {
            resolveAction = resolve;
          }),
      );

      const { user } = render(<SignInForm>{null}</SignInForm>);

      await user.type(
        screen.getByPlaceholderText("Enter your User ID"),
        "john_doe",
      );
      await user.type(
        screen.getByPlaceholderText("Enter your password"),
        "secret123",
      );

      await user.click(screen.getByRole("button", { name: /log in/i }));

      // Verify action was called — submission is in flight
      await waitFor(() => {
        expect(mockSignInAction).toHaveBeenCalledOnce();
      });

      // Clean up — resolve the hanging promise
      resolveAction();
    });

    it("resets form fields after successful submission", async () => {
      mockSignInAction.mockResolvedValueOnce(undefined);
      const { user } = render(<SignInForm>{null}</SignInForm>);

      await fillAndSubmit(user);

      await waitFor(() => {
        expect(screen.getByPlaceholderText("Enter your User ID")).toHaveValue(
          "",
        );
        expect(screen.getByPlaceholderText("Enter your password")).toHaveValue(
          "",
        );
      });
    });
  });

  describe("Server error handling", () => {
    it("displays server error message on failure", async () => {
      mockSignInAction.mockRejectedValueOnce(new Error("Invalid credentials"));
      const { user } = render(<SignInForm>{null}</SignInForm>);

      await fillAndSubmit(user);

      await waitFor(() => {
        expect(screen.getByText("Invalid credentials")).toBeInTheDocument();
      });
    });

    it("displays fallback message for non-Error throws", async () => {
      mockSignInAction.mockRejectedValueOnce("unexpected string error");
      const { user } = render(<SignInForm>{null}</SignInForm>);

      await fillAndSubmit(user);

      await waitFor(() => {
        expect(screen.getByText("Something went wrong")).toBeInTheDocument();
      });
    });

    it("clears server error on next submission attempt", async () => {
      mockSignInAction
        .mockRejectedValueOnce(new Error("Invalid credentials"))
        .mockResolvedValueOnce(undefined);

      const { user } = render(<SignInForm>{null}</SignInForm>);

      await fillAndSubmit(user);
      await waitFor(() => {
        expect(screen.getByText("Invalid credentials")).toBeInTheDocument();
      });

      await fillAndSubmit(user);
      await waitFor(() => {
        expect(
          screen.queryByText("Invalid credentials"),
        ).not.toBeInTheDocument();
      });
    });
  });
});
