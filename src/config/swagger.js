import swaggerJsdoc from "swagger-jsdoc";
import config from "./index.js";

const swaggerOptions = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "ShipNow API",
      version: "1.0.0",
      description:
        "API de ShipNow organizada bajo arquitectura por capas (Controller -> Service -> Repository), con mocking y carga controlada de datos, manejo centralizado de errores y logging con Winston.",
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: "Servidor local de desarrollo",
      },
    ],
    tags: [
      {
        name: "Users",
        description: "Gestión de usuarios y actualización de roles",
      },
      {
        name: "Orders",
        description: "Simulación y carga de datos de pedidos (sin rutas CRUD HTTP directas en esta versión)",
      },
      {
        name: "Deliveries",
        description: "Simulación y carga de datos de entregas (sin rutas CRUD HTTP directas en esta versión)",
      },
      {
        name: "Mocks",
        description: "Generación de datos simulados y carga controlada (seed) en MongoDB",
      },
      {
        name: "Logger",
        description: "Herramienta interna de validación del sistema de logs (no es funcionalidad de negocio)",
      },
    ],
    components: {
      schemas: {
        User: {
          type: "object",
          properties: {
            _id: { type: "string", example: "65f1a2b3c4d5e6f7a8b9c0d1" },
            name: { type: "string", example: "Carlos Sánchez" },
            email: { type: "string", format: "email", example: "carlos@shipnow-test.com" },
            role: { type: "string", enum: ["USER", "COURIER", "ADMIN"], example: "USER" },
            status: { type: "string", example: "ACTIVE" },
          },
        },
        OrderItem: {
          type: "object",
          properties: {
            product: { type: "string", example: "65f1a2b3c4d5e6f7a8b9c0d2" },
            quantity: { type: "integer", minimum: 1, example: 2 },
            unitPrice: { type: "number", minimum: 0, example: 15000 },
          },
        },
        Order: {
          type: "object",
          properties: {
            _id: { type: "string", example: "65f1a2b3c4d5e6f7a8b9c0d3" },
            code: { type: "string", example: "ORD-ABC123-1-XYZ" },
            customer: { type: "string", example: "65f1a2b3c4d5e6f7a8b9c0d1" },
            items: {
              type: "array",
              items: { $ref: "#/components/schemas/OrderItem" },
            },
            totalAmount: { type: "number", example: 30000 },
            status: { type: "string", example: "PENDING" },
            priority: { type: "string", example: "NORMAL" },
            shippingAddress: { type: "string", example: "Av. Colón 1234, Córdoba" },
          },
        },
        Delivery: {
          type: "object",
          properties: {
            _id: { type: "string", example: "65f1a2b3c4d5e6f7a8b9c0d4" },
            trackingCode: { type: "string", example: "TRK-ABC123-1-WXYZ" },
            order: { type: "string", example: "65f1a2b3c4d5e6f7a8b9c0d3" },
            courier: { type: "string", nullable: true, example: "65f1a2b3c4d5e6f7a8b9c0d5" },
            status: { type: "string", example: "UNASSIGNED" },
            estimatedDeliveryDate: { type: "string", format: "date-time" },
          },
        },
        SuccessResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Operación ejecutada correctamente" },
          },
          required: ["success"],
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            error: {
              type: "object",
              properties: {
                code: { type: "string", example: "VALIDATION_ERROR" },
                message: { type: "string", example: "Descripción legible del problema" },
                details: { type: "object", nullable: true, example: null },
              },
              required: ["code", "message", "details"],
            },
          },
          required: ["success", "error"],
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);