package config

import "testing"

func TestLoadUsesDefaultsWhenEnvironmentIsMissing(t *testing.T) {
	t.Setenv("APP_NAME", "")
	t.Setenv("PORT", "")
	t.Setenv("LOG_LEVEL", "")

	cfg, err := Load()
	if err != nil {
		t.Fatalf("Load() returned error: %v", err)
	}

	if cfg.AppName != defaultAppName {
		t.Fatalf("expected app name %q, got %q", defaultAppName, cfg.AppName)
	}
	if cfg.Port != defaultPort {
		t.Fatalf("expected port %q, got %q", defaultPort, cfg.Port)
	}
	if cfg.LogLevel != defaultLogLevel {
		t.Fatalf("expected log level %q, got %q", defaultLogLevel, cfg.LogLevel)
	}
}

func TestLoadRejectsInvalidPort(t *testing.T) {
	t.Setenv("PORT", "eighty")

	_, err := Load()
	if err == nil {
		t.Fatal("expected Load() to reject a non-numeric port")
	}
}

func TestLoadRejectsInvalidLogLevel(t *testing.T) {
	t.Setenv("LOG_LEVEL", "verbose")

	_, err := Load()
	if err == nil {
		t.Fatal("expected Load() to reject an unsupported log level")
	}
}
