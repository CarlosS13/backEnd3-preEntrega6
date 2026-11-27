import request from "supertest";
import { expect } from "chai";
import app from "../src/app.js";
import "./setup.js";

describe("Endpoints de Users y manejo de errores", function () {
  this.timeout(10000);

  it("GET /api/users devuelve 200 y un listado de usuarios", async () => {
    const res = await request(app).get("/api/users");

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("data").that.is.an("array");
  });

  it("POST /api/users crea un usuario válido, permite consultarlo por ID y actualizar su rol", async () => {
    const uniqueEmail = `user.${Date.now()}@shipnow-e2e-test.com`;

    const createRes = await request(app).post("/api/users").send({
      name: "Usuario Prueba E2E",
      email: uniqueEmail,
      role: "USER",
    });

    expect(createRes.status).to.equal(201);
    expect(createRes.body).to.have.property("data").that.is.an("object");
    expect(createRes.body.data).to.have.property("email", uniqueEmail);
    expect(createRes.body.data).to.have.property("role", "USER");

    const userId = createRes.body.data._id || createRes.body.data.id;
    expect(userId).to.be.a("string").and.not.empty;

    const getByIdRes = await request(app).get(`/api/users/${userId}`);
    expect(getByIdRes.status).to.equal(200);
    expect(getByIdRes.body).to.have.property("data").that.is.an("object");
    expect(getByIdRes.body.data).to.have.property("email", uniqueEmail);

    const roleRes = await request(app)
      .patch(`/api/users/${userId}/role`)
      .send({ role: "COURIER" });

    expect(roleRes.status).to.equal(200);
    expect(roleRes.body).to.have.property("data").that.is.an("object");
    expect(roleRes.body.data).to.have.property("role", "COURIER");
  });

  it("POST /api/users con datos incompletos devuelve 400 y formato de error uniforme", async () => {
    const res = await request(app).post("/api/users").send({
      name: "Sin Email",
    });

    expect(res.status).to.equal(400);
    expect(res.body).to.have.property("success", false);
    expect(res.body).to.have.property("error").that.is.an("object");
    expect(res.body.error).to.have.property("code");
    expect(res.body.error).to.have.property("message").that.is.a("string");
  });

  it("PATCH /api/users/:id/role con rol inválido devuelve 400 y formato de error uniforme", async () => {
    const createRes = await request(app).post("/api/users").send({
      name: "Usuario Rol Inválido",
      email: `rol.${Date.now()}@shipnow-e2e-test.com`,
    });

    const userId = createRes.body.data._id || createRes.body.data.id;

    const res = await request(app)
      .patch(`/api/users/${userId}/role`)
      .send({ role: "ROL_INEXISTENTE" });

    expect(res.status).to.equal(400);
    expect(res.body).to.have.property("success", false);
    expect(res.body.error).to.have.property("code", "INVALID_ROLE");
  });

  it("GET /api/users/:id con recurso inexistente devuelve 404 y USER_NOT_FOUND", async () => {
    const nonExistentId = "65f1a2b3c4d5e6f7a8b9c0d1";
    const res = await request(app).get(`/api/users/${nonExistentId}`);

    expect(res.status).to.equal(404);
    expect(res.body).to.have.property("success", false);
    expect(res.body.error).to.have.property("code", "USER_NOT_FOUND");
  });
});