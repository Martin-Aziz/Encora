package main

import (
	"log"
	"os"

	"github.com/martin/encora/backend/internal/app"
)

func main() {
	server := app.New()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	if err := server.Listen(":" + port); err != nil {
		log.Fatal(err)
	}
}
