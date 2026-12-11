import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";

describe("GET /health", () => {
  it("returns HTTP 200 with a healthy status", async () => {
    // Arrange
    const app = createApp();

    // Act
    const response = await request(app).get("/health");

    // Assert
    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      status: "ok",
    });
  });
});
