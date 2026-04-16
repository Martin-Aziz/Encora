package config

import (
	"fmt"
	"os"
	"strconv"
	"strings"
)

const (
	defaultAppName  = "Encora API"
	defaultPort     = "8080"
	defaultLogLevel = "info"
)

type Config struct {
	AppName  string
	Port     string
	LogLevel string
}

func Load() (Config, error) {
	cfg := Config{
		AppName:  valueOrDefault("APP_NAME", defaultAppName),
		Port:     valueOrDefault("PORT", defaultPort),
		LogLevel: strings.ToLower(valueOrDefault("LOG_LEVEL", defaultLogLevel)),
	}

	if _, err := strconv.Atoi(cfg.Port); err != nil {
		return Config{}, fmt.Errorf("invalid PORT %q: must be numeric", cfg.Port)
	}

	switch cfg.LogLevel {
	case "debug", "info", "warn", "error":
		return cfg, nil
	default:
		return Config{}, fmt.Errorf("invalid LOG_LEVEL %q: must be debug, info, warn, or error", cfg.LogLevel)
	}
}

func valueOrDefault(key, fallback string) string {
	if value := strings.TrimSpace(os.Getenv(key)); value != "" {
		return value
	}

	return fallback
}
