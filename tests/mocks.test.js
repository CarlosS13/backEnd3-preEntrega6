import request from "supertest";
import { expect } from "chai";
import app from "../src/app.js";
import "./setup.js";

describe("Endpoints de Mocks (users, orders, deliveries)", function () {
  this.timeout(10000);

  it("GET /api/mocks/users devuelve 200 y la cantidad solicitada", async () => {
    const res = await request(app).get("/api/mocks/users?qty=2");

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array").with.lengthOf(2);
    expect(res.body[0]).to.have.property("email").that.is.a("string");
  });

  it("GET /api/mocks/orders devuelve 200 y pedidos simulados con estructura esperada", async () => {
    const res = await request(app).get("/api/mocks/orders?qty=2");

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array").with.lengthOf(2);
    expect(res.body[0]).to.have.property("status").that.is.a("string");
    expect(res.body[0]).to.have.property("items").that.is.an("array");
  });

  it("GET /api/mocks/deliveries devuelve 200 y entregas simuladas con estructura esperada", async () => {
    const res = await request(app).get("/api/mocks/deliveries?qty=2");

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array").with.lengthOf(2);
    expect(res.body[0]).to.have.property("status").that.is.a("string");
  });

  it("GET /api/mocks/users con qty inválida devuelve 400 y INVALID_MOCK_QTY", async () => {
    const res = await request(app).get("/api/mocks/users?qty=-3");

    expect(res.status).to.equal(400);
    expect(res.body).to.have.property("success", false);
    expect(res.body.error).to.have.property("code", "INVALID_MOCK_QTY");
  });
});