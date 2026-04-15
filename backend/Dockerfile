FROM golang:1.22-alpine AS build

WORKDIR /app

COPY go.mod ./
COPY go.sum ./
COPY internal ./internal
COPY cmd ./cmd

RUN go mod download
RUN CGO_ENABLED=0 GOOS=linux go build -o /out/api ./cmd/api

FROM alpine:3.21

WORKDIR /app

COPY --from=build /out/api /app/api

EXPOSE 8080

CMD ["/app/api"]
