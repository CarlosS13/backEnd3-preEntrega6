import { Router } from "express";
import logger from "../config/logger.js";
import { HTTP_STATUS } from "../utils/constants.js";

const router = Router();

router.get("/test", (req, res) => {
  logger.debug("Prueba de log nivel DEBUG en ShipNow API");
  logger.http(`Prueba de log nivel HTTP en ${req.method} ${req.originalUrl}`);
  logger.info("Prueba de log nivel INFO en ShipNow API");
  logger.warning("Prueba de log nivel WARNING: recurso con observación preventiva");
  logger.error("Prueba de log nivel ERROR: fallo simulado en operación");
  logger.fatal("Prueba de log nivel FATAL: condición crítica simulada");

  res.status(HTTP_STATUS.OK).json({
    success: true,
    message: "Logs de prueba emitidos en todos los niveles",
    levels: ["debug", "http", "info", "warning", "error", "fatal"],
  });
});

export default router;