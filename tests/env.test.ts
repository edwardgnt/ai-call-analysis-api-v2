import { describe, expect, it } from "vitest";
import { parseEnv } from "../src/config/env.js";

describe("parseEnv", () => {
  const validEnv = {
    POSTGRES_HOST: "127.0.0.1",
    POSTGRES_PORT: "5432",
    POSTGRES_DB: "test_database",
    POSTGRES_USER: "test_user",
    POSTGRES_PASSWORD: "test_password",
  };

  it("parses valid environment configuration", () => {
    // Arrange
    const source = { ...validEnv };

    // Act
    const result = parseEnv(source);

    // Assert
    expect(result).toEqual({
      ...validEnv,
      POSTGRES_PORT: 5432,
    });
  });

  it("uses default host and port when omitted", () => {
    // Arrange
    const source = {
      ...validEnv,
      POSTGRES_HOST: undefined,
      POSTGRES_PORT: undefined,
    };

    // Act
    const result = parseEnv(source);

    // Assert
    expect(result.POSTGRES_HOST).toBe("127.0.0.1");
    expect(result.POSTGRES_PORT).toBe(5432);
  });

  it("rejects a missing database password", () => {
    // Arrange
    const source = {
      ...validEnv,
      POSTGRES_PASSWORD: undefined,
    };

    // Act & Assert
    expect(() => parseEnv(source)).toThrow(
      "Invalid environment configuration: POSTGRES_PASSWORD",
    );
  });

  it("rejects an invalid database port", () => {
    // Arrange
    const source = {
      ...validEnv,
      POSTGRES_PORT: "70000",
    };

    // Act & Assert
    expect(() => parseEnv(source)).toThrow(
      "Invalid environment configuration: POSTGRES_PORT",
    );
  });
});
