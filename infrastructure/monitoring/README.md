# Monitoring Infrastructure

This folder contains monitoring-related configuration and guidance for the Hồng Mông Khởi Nguyên project.

## Goals

- Collect runtime metrics from core services
- Provide a Prometheus scrape configuration for Kubernetes
- Define a basic Alertmanager configuration for service alerts
- Document how to connect monitoring to the current repo

## Files

- `prometheus-scrape-config.yaml` - Prometheus scrape configuration for Hồng Mông Khởi Nguyên services and Kubernetes components.
- `alertmanager-config.yaml` - Basic Alertmanager configuration template.

## Usage

1. Deploy a Prometheus instance in your cluster.
2. Mount `prometheus-scrape-config.yaml` as the Prometheus scrape configuration.
3. Deploy Alertmanager with `alertmanager-config.yaml`.
4. Ensure deployed services expose `/metrics` and `/health`.
5. Make sure Kubernetes deployments in `infrastructure/kubernetes/` include Prometheus annotations.
6. For local development, use `docker-compose.monitoring.yml` alongside `docker-compose.yml`.

## Recommended metrics endpoints

- `auth-service`: `/metrics`
- `user-service`: `/metrics`
- `world-service`: `/metrics`
- `analytics-service`: `/metrics`
- `matchmaking-service`: `/metrics`
- Kubernetes node exporter
- Kubernetes API server and kubelet

For development, point Prometheus to the service endpoints exposed by the Kubernetes ClusterIP services or by docker-compose ports.
## Next steps

- Add service instrumentation for `/metrics` in each service.
- Add Grafana dashboards for latency, request rate, and error rate.
- Add a GitHub workflow or deployment script for monitoring stack rollout.
- Expand Prometheus scrape configuration when additional Hồng Mông Khởi Nguyên services are deployed.
