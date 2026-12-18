import { describe, expect, it } from "vitest";
import { validateEmail, validatePassword } from "../app/utils/validation";

describe("validateEmail", () => {
  it("accepts a valid email address", () => {
    expect(validateEmail("fakhri@example.com")).toBe(true);
  });

  it("rejects an email without domain", () => {
    expect(validateEmail("fakhri@")).toBe(false);
  });

  it("rejects whitespace in an email", () => {
    expect(validateEmail("fakhri hadi@example.com")).toBe(false);
  });
});

describe("validatePassword", () => {
  it("accepts a password with at least six characters", () => {
    expect(validatePassword("rahasia123")).toBe(true);
  });

  it("rejects a password shorter than six characters", () => {
    expect(validatePassword("12345")).toBe(false);
  });

  it("accepts exactly six characters (boundary case)", () => {
    expect(validatePassword("123456")).toBe(true);
  });

  it("rejects an empty password", () => {
    expect(validatePassword("")).toBe(false);
  });
});
