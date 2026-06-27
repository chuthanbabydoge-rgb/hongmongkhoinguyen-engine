# Kubernetes manifests for HongMongKhoiNguyen

Tạo namespace và deploy cho các dịch vụ cơ bản.

Sử dụng:

```bash
kubectl apply -f namespace.yaml
kubectl apply -f auth-service-deployment.yaml
kubectl apply -f auth-service-service.yaml
kubectl apply -f user-service-deployment.yaml
kubectl apply -f user-service-service.yaml
kubectl apply -f world-service-deployment.yaml
kubectl apply -f world-service-service.yaml
kubectl apply -f analytics-service-deployment.yaml
kubectl apply -f analytics-service-service.yaml
kubectl apply -f analytics-service-hpa.yaml
kubectl apply -f matchmaking-service-deployment.yaml
kubectl apply -f matchmaking-service-service.yaml
kubectl apply -f matchmaking-service-hpa.yaml
kubectl apply -f auth-service-hpa.yaml
kubectl apply -f user-service-hpa.yaml
kubectl apply -f world-service-hpa.yaml
```

Thay `image` bằng tag build thực tế khi deploy.

Autoscaling:

- `auth-service-hpa.yaml`, `user-service-hpa.yaml`, `world-service-hpa.yaml` cấu hình `HorizontalPodAutoscaler`.
- Mỗi HPA scale từ 1 đến 5 replicas theo CPU utilization target 50%.
- Kiểm tra trạng thái:

```bash
kubectl get hpa -n hongmongkhoinguyen
```

Monitoring:

- Use the monitoring config under `infrastructure/monitoring/` to connect Prometheus and Alertmanager.
- Ensure service manifests expose `/metrics` and `/health` endpoints in the deployed services.
- Add Prometheus scrape jobs for the core services using `prometheus-scrape-config.yaml`.
