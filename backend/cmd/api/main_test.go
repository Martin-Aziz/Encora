package main

import (
	"bytes"
	"strings"
	"testing"
)

func TestNewLoggerUsesRequestedLevel(t *testing.T) {
	var buffer bytes.Buffer
	logger := newLogger(&buffer, "debug")
	logger.Debug("hello")

	if !strings.Contains(buffer.String(), `"level":"DEBUG"`) {
		t.Fatalf("expected debug log output, got %q", buffer.String())
	}
}
