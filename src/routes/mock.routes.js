import { Router } from "express";
import mockController from "../controllers/mock.controller.js";

const router = Router();

/**
 * @openapi
 * /api/mocks/users:
 *   get:
 *     summary: Generar usuarios simulados (sin persistir)
 *     description: Genera usuarios ficticios en memoria sin guardarlos en MongoDB.
 *     tags: [Mocks, Users]
 *     parameters:
 *       - in: query
 *         name: qty
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 5
 *         description: Cantidad de registros a generar (entero entre 1 y 100).
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *           enum: [USER, COURIER, ADMIN]
 *         description: Rol opcional para filtrar o forzar en los usuarios generados.
 *     responses:
 *       200:
 *         description: Usuarios simulados generados en memoria.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/User"
 *       400:
 *         description: Cantidad o rol inválido (INVALID_MOCK_QTY o INVALID_ROLE).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       500:
 *         description: Error interno del servidor (INTERNAL_ERROR).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
router.get("/users", mockController.getUsers);

/**
 * @openapi
 * /api/mocks/orders:
 *   get:
 *     summary: Generar pedidos simulados (sin persistir)
 *     description: Genera pedidos ficticios con ítems, estados y prioridades en memoria sin guardarlos en MongoDB.
 *     tags: [Mocks, Orders]
 *     parameters:
 *       - in: query
 *         name: qty
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 5
 *         description: Cantidad de pedidos a generar (entero entre 1 y 100).
 *     responses:
 *       200:
 *         description: Pedidos simulados generados en memoria.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Order"
 *       400:
 *         description: Cantidad inválida (INVALID_MOCK_QTY).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       500:
 *         description: Error interno del servidor (INTERNAL_ERROR).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
router.get("/orders", mockController.getOrders);

/**
 * @openapi
 * /api/mocks/deliveries:
 *   get:
 *     summary: Generar entregas simuladas (sin persistir)
 *     description: Genera entregas ficticias vinculadas a pedidos y repartidores en memoria sin guardarlas en MongoDB.
 *     tags: [Mocks, Deliveries]
 *     parameters:
 *       - in: query
 *         name: qty
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 5
 *         description: Cantidad de entregas a generar (entero entre 1 y 100).
 *     responses:
 *       200:
 *         description: Entregas simuladas generadas en memoria.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Delivery"
 *       400:
 *         description: Cantidad inválida (INVALID_MOCK_QTY).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       500:
 *         description: Error interno del servidor (INTERNAL_ERROR).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
router.get("/deliveries", mockController.getDeliveries);

/**
 * @openapi
 * /api/mocks/seed:
 *   post:
 *     summary: Insertar datos de prueba en MongoDB (seed)
 *     description: Inserta registros mock en MongoDB de forma controlada según la entidad y cantidad indicadas por query params (no requiere body).
 *     tags: [Mocks, Users, Orders, Deliveries]
 *     parameters:
 *       - in: query
 *         name: entity
 *         schema:
 *           type: string
 *           enum: [users, couriers, products, orders, deliveries, all]
 *           default: users
 *         description: Entidad o dataset a insertar en MongoDB.
 *       - in: query
 *         name: qty
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Cantidad de registros a insertar (entero entre 1 y 100).
 *     responses:
 *       201:
 *         description: Datos de prueba insertados correctamente en MongoDB.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 insertados:
 *                   oneOf:
 *                     - type: integer
 *                       example: 10
 *                     - type: object
 *                 coleccion:
 *                   type: string
 *                   example: "usuarios"
 *       400:
 *         description: Cantidad o entidad inválida (INVALID_MOCK_QTY o INVALID_MOCK_ENTITY).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       500:
 *         description: Error al persistir los datos en MongoDB (SEED_FAILED o INTERNAL_ERROR).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
router.post("/seed", mockController.seed);

export default router;