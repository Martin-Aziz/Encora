# API

## Status

The implementation currently exposes a single runtime endpoint.

## GET /health

Returns service liveness for container and deployment checks.

### Response

```json
{
  "status": "ok",
  "service": "api"
}
```

## Planned Endpoints

- `/api/v1/auth/signup`
- `/api/v1/auth/login`
- `/api/v1/auth/refresh`
- `/api/v1/conversations`
- `/api/v1/messages/:id`
