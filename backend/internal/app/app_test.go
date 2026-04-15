package app

import (
	"encoding/json"
	"net/http/httptest"
	"testing"
)

func TestHealthEndpoint(t *testing.T) {
	server := New()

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
}
