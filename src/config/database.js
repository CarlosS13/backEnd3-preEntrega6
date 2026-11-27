import mongoose from "mongoose";
import config from "./index.js";
import logger from "./logger.js";

export async function connectDatabase() {
  try {
    await mongoose.connect(config.mongoUri);
    logger.info(`Conexión a MongoDB establecida (${config.env})`);
  } catch (error) {
    logger.fatal(`No se pudo conectar a MongoDB: ${error.message}`);
    throw error;
  }
}