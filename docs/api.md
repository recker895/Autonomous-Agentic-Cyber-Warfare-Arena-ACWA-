# API Reference

Run the backend and open Swagger UI:

```text
http://localhost:8000/docs
```

Primary REST resources:

- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/projects`
- `POST /api/v1/projects`
- `GET /api/v1/simulations`
- `POST /api/v1/simulations`
- `POST /api/v1/simulations/{simulation_id}/start`
- `POST /api/v1/simulations/{simulation_id}/advance`
- `GET /api/v1/events/{simulation_id}`
- `GET /api/v1/analytics`

Default seeded credentials:

```text
admin@acwa.local
ChangeMe123!
```
