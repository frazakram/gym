import { describe, expect, it } from "vitest";
import { describeAuthFailure } from "@/lib/auth-errors";
import { googleSignInErrorMessage } from "@/lib/google-signin-errors";

describe("describeAuthFailure", () => {
  it("blames the connection only when the request got no answer", () => {
    const m = describeAuthFailure({ kind: "network" });
    expect(m.title).toBe("No connection");
    expect(m.description).toMatch(/internet connection/i);
  });

  it.each([500, 502, 503, 504])("blames the server for HTTP %i, not the connection", (status) => {
    const m = describeAuthFailure({ kind: "response", action: "login", status, message: "Internal server error" });
    expect(m.title).toBe("Server problem");
    expect(m.description).not.toMatch(/internet/i);
  });

  it("treats an answer with no usable message (a non-JSON error page) as a server problem", () => {
    for (const message of [undefined, null, "", 42, "x".repeat(300)]) {
      const m = describeAuthFailure({ kind: "response", action: "login", status: 400, message });
      expect(m.title).toBe("Server problem");
    }
  });

  it("shows the server's own message for client errors", () => {
    expect(describeAuthFailure({ kind: "response", action: "login", status: 401, message: "Invalid credentials" })).toEqual({
      title: "Login failed",
      description: "Invalid credentials",
    });
    expect(describeAuthFailure({ kind: "response", action: "register", status: 409, message: "Username already taken" }).title).toBe(
      "Registration failed",
    );
    expect(describeAuthFailure({ kind: "response", action: "login", status: 429, message: "Too many login attempts. Try again in 30s." }).description).toMatch(
      /Too many/,
    );
  });
});

describe("googleSignInErrorMessage", () => {
  it("explains a server-side failure as ours, not Google's", () => {
    const m = googleSignInErrorMessage("google_server_error");
    expect(m?.title).toMatch(/temporarily unavailable/i);
    expect(m?.description).toMatch(/server/i);
  });

  it("keeps the generic message for unknown Google errors and ignores other codes", () => {
    expect(googleSignInErrorMessage("google_failed")?.title).toBe("Google sign-in failed");
    expect(googleSignInErrorMessage("something_else")).toBeNull();
    expect(googleSignInErrorMessage(null)).toBeNull();
  });
});
