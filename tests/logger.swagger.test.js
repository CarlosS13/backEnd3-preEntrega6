import request from "supertest";
import { expect } from "chai";
import app from "../src/app.js";
import "./setup.js";

describe("Logger, Swagger UI y rutas inexistentes", function () {
  this.timeout(10000);

  it("GET /api/logs/test devuelve 200, success: true y los niveles de log", async () => {
    const res = await request(app).get("/api/logs/test");

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("success", true);
    expect(res.body).to.have.property("levels").that.is.an("array");
    expect(res.body.levels).to.include.members(["debug", "http", "info", "warning", "error", "fatal"]);
  });

  it("GET /api/docs/ responde con la interfaz de Swagger UI", async () => {
    const res = await request(app).get("/api/docs/");

    expect(res.status).to.equal(200);
    expect(res.text).to.include("Swagger UI");
  });

  it("GET /api/ruta-inexistente devuelve 404 y código NOT_FOUND", async () => {
    const res = await request(app).get("/api/ruta-inexistente");

    expect(res.status).to.equal(404);
    expect(res.body).to.have.property("success", false);
    expect(res.body.error).to.have.property("code", "NOT_FOUND");
  });
});