package main

import (
	"context"
	"io"
	"log/slog"
	"os"
	"os/signal"
	"strings"
	"syscall"

	"github.com/gofiber/fiber/v2"
	"github.com/martin/encora/backend/internal/app"
	"github.com/martin/encora/backend/internal/config"
)

func main() {
	cfg, err := config.Load()
	if err != nil {
		newLogger(io.Discard, "error").Error("failed to load config", "error", err)
		os.Exit(1)
	}

	logger := newLogger(os.Stdout, cfg.LogLevel)
	server := app.New(app.Config{
		AppName: cfg.AppName,
		Logger:  logger,
	})

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	serverErr := make(chan error, 1)
	go func() {
		serverErr <- server.Listen(":" + cfg.Port)
	}()

	select {
	case <-ctx.Done():
		if err := shutdown(server); err != nil {
			logger.Error("failed to shut down server", "error", err)
			os.Exit(1)
		}

		if err := <-serverErr; err != nil && !isExpectedShutdownError(err) {
			logger.Error("server stopped with error", "error", err)
			os.Exit(1)
		}
	case err := <-serverErr:
		if err != nil {
			logger.Error("server stopped with error", "error", err)
			os.Exit(1)
		}
	}
}

func newLogger(writer io.Writer, level string) *slog.Logger {
	logLevel := slog.LevelInfo
	switch strings.ToLower(level) {
	case "debug":
		logLevel = slog.LevelDebug
	case "warn":
		logLevel = slog.LevelWarn
	case "error":
		logLevel = slog.LevelError
	}

	return slog.New(slog.NewJSONHandler(writer, &slog.HandlerOptions{Level: logLevel}))
}

func shutdown(server *fiber.App) error {
	return server.Shutdown()
}

func isExpectedShutdownError(err error) bool {
	return err != nil && strings.Contains(strings.ToLower(err.Error()), "closed")
}
