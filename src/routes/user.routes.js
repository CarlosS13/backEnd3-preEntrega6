import { Router } from "express";
import userController from "../controllers/user.controller.js";

const router = Router();

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Listar usuarios
 *     description: Obtiene la lista de usuarios registrados en ShipNow.
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/User"
 *       500:
 *         description: Error interno del servidor (INTERNAL_ERROR).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *   post:
 *     summary: Registrar un nuevo usuario
 *     description: Crea un usuario con nombre, correo único y rol opcional (por defecto USER).
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email]
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Carlos Sánchez"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "carlos@shipnow-test.com"
 *               role:
 *                 type: string
 *                 enum: [USER, COURIER, ADMIN]
 *                 example: "USER"
 *     responses:
 *       201:
 *         description: Usuario creado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/User"
 *       400:
 *         description: Datos inválidos o rol inválido (VALIDATION_ERROR o INVALID_ROLE).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       409:
 *         description: Correo electrónico ya registrado (DUPLICATE_RESOURCE).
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
router.get("/", userController.getAll);
router.post("/", userController.create);

/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     summary: Obtener un usuario por ID
 *     description: Devuelve los datos de un usuario a partir de su identificador de MongoDB.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *     responses:
 *       200:
 *         description: Usuario encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/User"
 *       400:
 *         description: Identificador con formato inválido (INVALID_ID).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       404:
 *         description: Usuario no encontrado (USER_NOT_FOUND).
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
router.get("/:id", userController.getById);

/**
 * @openapi
 * /api/users/{id}/role:
 *   patch:
 *     summary: Actualizar rol de un usuario
 *     description: Cambia el rol de un usuario existente a USER, COURIER o ADMIN.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [role]
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [USER, COURIER, ADMIN]
 *                 example: "COURIER"
 *     responses:
 *       200:
 *         description: Rol actualizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/User"
 *       400:
 *         description: ID o rol inválido (INVALID_ID o INVALID_ROLE).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       404:
 *         description: Usuario no encontrado (USER_NOT_FOUND).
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
router.patch("/:id/role", userController.updateRole);

export default router;