import fs from "node:fs";
import path from "node:path";
import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";

const LOG_DIR = path.resolve(process.cwd(), "logs");
if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

export const LOG_LEVELS = {
  fatal: 0,
  error: 1,
  warning: 2,
  info: 3,
  http: 4,
  debug: 5,
};

const LOG_COLORS = {
  fatal: "red bold",
  error: "red",
  warning: "yellow",
  info: "green",
  http: "magenta",
  debug: "cyan",
};

winston.addColors(LOG_COLORS);

const env = process.env.NODE_ENV || "development";
const consoleLevel = env === "production" ? "info" : "debug";

const timestampFormat = winston.format.timestamp({
  format: "YYYY-MM-DD HH:mm:ss",
});

const plainLineFormat = winston.format.printf(({ timestamp, level, message }) => {
  return `${timestamp} [${level.padEnd(7)}] ${message}`;
});

const consoleLineFormat = winston.format.combine(
  timestampFormat,
  winston.format.colorize({ level: true }),
  winston.format.printf(({ timestamp, level, message }) => {
    return `${timestamp} [${level}] ${message}`;
  })
);

const fileLineFormat = winston.format.combine(
  timestampFormat,
  plainLineFormat
);

const onlyErrorAndFatal = winston.format((info) => {
  return info.level === "error" || info.level === "fatal" ? info : false;
});

const errorRotateTransport = new DailyRotateFile({
  dirname: LOG_DIR,
  filename: "error-%DATE%.log",
  datePattern: "YYYY-MM-DD",
  level: "fatal",
  maxSize: "10m",
  maxFiles: "14d",
  format: winston.format.combine(onlyErrorAndFatal(), fileLineFormat),
});

const combinedRotateTransport = new DailyRotateFile({
  dirname: LOG_DIR,
  filename: "combined-%DATE%.log",
  datePattern: "YYYY-MM-DD",
  level: env === "production" ? "info" : "debug",
  maxSize: "10m",
  maxFiles: "14d",
  format: fileLineFormat,
});

const logger = winston.createLogger({
  levels: LOG_LEVELS,
  level: "debug",
  transports: [
    new winston.transports.Console({
      level: consoleLevel,
      format: consoleLineFormat,
    }),
    errorRotateTransport,
    combinedRotateTransport,
  ],
});

export default logger;