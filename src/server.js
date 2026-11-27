import config from "./config/index.js";
import { connectDatabase } from "./config/database.js";
import app from "./app.js";
import logger from "./config/logger.js";

async function bootstrap() {
  await connectDatabase();

  app.listen(config.port, () => {
    logger.info(`Servidor ShipNow escuchando en http://localhost:${config.port}`);
  });
}

bootstrap().catch((error) => {
  logger.fatal(`Falló el arranque de ShipNow API: ${error.message}`);
  process.exit(1);
});