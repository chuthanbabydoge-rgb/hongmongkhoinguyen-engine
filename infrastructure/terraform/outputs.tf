output "kube_namespace" {
  description = "The Kubernetes namespace created for HongMongKhoiNguyen."
  value       = kubernetes_namespace.hongmongkhoinguyen.metadata[0].name
}
