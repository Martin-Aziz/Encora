package app

import (
	"bytes"
	"encoding/json"
	"net/http/httptest"
	"testing"

	"log/slog"
)

func TestHealthEndpoint(t *testing.T) {
	server := New(Config{AppName: "Encora API", Logger: slog.New(slog.NewJSONHandler(&bytes.Buffer{}, nil))})

	response, err := server.Test(httptest.NewRequest("GET", "/health", nil))
	if err != nil {
		t.Fatalf("unexpected error creating test response: %v", err)
	}
	if response.StatusCode != 200 {
		t.Fatalf("expected 200, got %d", response.StatusCode)
	}

	var body map[string]string
	err = json.NewDecoder(response.Body).Decode(&body)
	if err != nil {
		t.Fatalf("unexpected error decoding response body: %v", err)
	}
	if body["status"] != "ok" {
		t.Fatalf("expected status ok, got %q", body["status"])
	}
	if body["service"] != "api" {
		t.Fatalf("expected service api, got %q", body["service"])
	}
	if response.Header.Get("X-Request-Id") == "" {
		t.Fatal("expected request ID header to be set")
	}
}

func TestHealthEndpointReturnsStructuredPayload(t *testing.T) {
	server := New(Config{Logger: slog.New(slog.NewJSONHandler(&bytes.Buffer{}, nil))})

	response, err := server.Test(httptest.NewRequest("GET", "/health", nil))
	if err != nil {
		t.Fatalf("unexpected error creating test response: %v", err)
	}

	var payload HealthResponse
	if err := json.NewDecoder(response.Body).Decode(&payload); err != nil {
		t.Fatalf("unexpected error decoding response body: %v", err)
	}

	if payload.Status != "ok" {
		t.Fatalf("expected status ok, got %q", payload.Status)
	}
}
