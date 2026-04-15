package app

import "github.com/gofiber/fiber/v2"

func New() *fiber.App {
	server := fiber.New(fiber.Config{AppName: "Encora API"})

	server.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"service": "api",
			"status":  "ok",
		})
	})

	return server
}
