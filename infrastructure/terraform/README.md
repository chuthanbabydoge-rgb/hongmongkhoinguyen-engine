# Terraform infrastructure for Hồng Mông Khởi Nguyên

Bộ cấu hình này tạo namespace Kubernetes và triển khai tài nguyên cơ bản.

Sử dụng:

```bash
terraform init
terraform apply
```

Chỉnh `var.kubeconfig_path` trong `terraform.tfvars` hoặc biến môi trường nếu cần.
