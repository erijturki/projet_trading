"use strict";

const winston = require("winston");
require("winston-daily-rotate-file");

const { combine, timestamp, printf } = winston.format;

const loggerFormat = printf(({ level, message, timestamp }) => {
  message = message.replace("\n", "");
  if (!message && level === "info") return "";
  return `${timestamp} [${level}] ${message}`;
});

const transport = new winston.transports.DailyRotateFile({
  filename: "logs/%DATE%.log",
  datePattern: "YYYY-MM-DD",
  zippedArchive: true,
  maxSize: "20m",
  maxFiles: "14d",
  format: combine(timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), loggerFormat),
});

transport.on("archive", async function (zipFilename) {
  if (services.email) {
    const { fileExists } = require("@exiry/utils/files.utils");
    try {
      const timestamp = zipFilename
        .replace("logs/backend-", "")
        .replace(".log.gz", "");
      const path = fileExists(zipFilename, "");
      if (!path) {
        throw new Error(
          `Archive file (${path}) - needed to send the email - is not found/accessible`
        );
      }
      const options = {
        to: "erijturki432@gmail.com",
        // TODO add the project name in the subject
        subject: timestamp + " - backend daily logs",
        template: "admin-send-log",
        context: {
          timestamp,
        },
        attachments: [
          {
            filename: zipFilename.replace("logs/", ""),
            path,
          },
        ],
      };

      await services.email.send(options);
    } catch (error) {
      catchError(error);
    }
  }
});

winston.loggers.add("logger", {
  format: combine(winston.format.errors({ stack: true })),
  transports: [
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
      format: combine(
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        loggerFormat
      ),
    }),
    transport,
    new winston.transports.Console({
      format: combine(
        winston.format.errors({ stack: true }),
        timestamp({ format: "" }),
        printf(({ level, message, stack }) => {
          message = message.replace("\n", "");
          if (!message && level === "info") return "";
          return `[${level}] ${message}` + (stack || "");
        })
      ),
    }),
  ],
});

winston.loggers.add("sqLogger", {
  level: "info",
  format: combine(timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), loggerFormat),
  transports: [
    new winston.transports.File({ filename: "logs/sql.log" }),
    new winston.transports.Console({
      outputCapture: "std",
      format: combine(
        winston.format.errors({ stack: true }),
        timestamp({ format: "" }),
        printf(({ level, message, stack }) => {
          message = message.replace("\n", "");
          if (!message && level === "info") return "";
          return `[${level}] ${message}` + (stack || "");
        })
      ),
    }),
  ],
});

global.logger = winston.loggers.get("logger");
const sqLogger = winston.loggers.get("sqLogger");

module.exports.sqLogger = sqLogger;
