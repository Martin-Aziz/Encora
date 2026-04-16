package app

import (
	"errors"
	"log/slog"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/recover"
	"github.com/gofiber/fiber/v2/middleware/requestid"
)

type Config struct {
	AppName string
	Logger  *slog.Logger
}

type HealthResponse struct {
	Service string `json:"service"`
	Status  string `json:"status"`
}

func New(cfg Config) *fiber.App {
	logger := cfg.Logger
	if logger == nil {
		logger = slog.Default()
	}

	appName := cfg.AppName
	if appName == "" {
		appName = "Encora API"
	}

	server := fiber.New(fiber.Config{
		AppName:      appName,
		ErrorHandler: errorHandler(logger),
	})

	server.Use(recover.New())
	server.Use(requestid.New())
	server.Use(requestLogger(logger))

	server.Get("/health", healthHandler)

	return server
}

func healthHandler(c *fiber.Ctx) error {
	return c.JSON(HealthResponse{Service: "api", Status: "ok"})
}

func requestLogger(logger *slog.Logger) fiber.Handler {
	return func(c *fiber.Ctx) error {
		startedAt := time.Now()
		err := c.Next()

		fields := []any{
			"request_id", c.Get(fiber.HeaderXRequestID),
			"method", c.Method(),
			"path", c.Path(),
			"status", c.Response().StatusCode(),
			"duration_ms", time.Since(startedAt).Milliseconds(),
		}

		if err != nil || c.Response().StatusCode() >= fiber.StatusInternalServerError {
			logger.Error("request completed", append(fields, "error", err)...)
			return err
		}

		if c.Response().StatusCode() >= fiber.StatusBadRequest {
			logger.Warn("request completed", fields...)
			return err
		}

		logger.Info("request completed", fields...)
		return err
	}
}

func errorHandler(logger *slog.Logger) fiber.ErrorHandler {
	return func(c *fiber.Ctx, err error) error {
		var fiberErr *fiber.Error
		statusCode := fiber.StatusInternalServerError
		if errors.As(err, &fiberErr) {
			statusCode = fiberErr.Code
		}

		logger.Error("request failed",
			"request_id", c.Get(fiber.HeaderXRequestID),
			"method", c.Method(),
			"path", c.Path(),
			"status", statusCode,
			"error", err,
		)

		return c.Status(statusCode).JSON(fiber.Map{
			"error": fiber.Map{
				"message": "request could not be completed",
			},
		})
	}
}
