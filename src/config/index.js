import dotenv from "dotenv";

dotenv.config();

const env = process.env.NODE_ENV || "development";
const resolvedMongoUri =
  env === "test" && process.env.MONGODB_URI_TEST?.trim()
    ? process.env.MONGODB_URI_TEST.trim()
    : process.env.MONGODB_URI?.trim();

if (!resolvedMongoUri) {
  throw new Error(
    "[Config Error] Faltan variables de entorno obligatorias: MONGODB_URI. Revisá tu archivo .env o .env.example."
  );
}

const port = Number(process.env.PORT) || 3000;
if (Number.isNaN(port) || port <= 0) {
  throw new Error(`[Config Error] PORT inválido: "${process.env.PORT}"`);
}

const config = Object.freeze({
  env,
  port,
  mongoUri: resolvedMongoUri,
});

export default config;