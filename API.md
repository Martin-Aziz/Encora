# API

## Status

The implementation currently exposes a single runtime endpoint for liveness checks.

All future routes should use typed request validation and structured error responses at the application boundary.

## GET /health

Returns service liveness for container and deployment checks.

### Response Codes

- `200 OK` - service is healthy

### Response

```json
{
  "status": "ok",
  "service": "api"
}
```

## Planned Endpoints

- `POST /api/v1/auth/signup`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `GET /api/v1/conversations`
- `GET /api/v1/messages/:id`
