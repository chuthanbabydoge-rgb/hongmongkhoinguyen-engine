output "kube_namespace" {
  description = "The Kubernetes namespace created for UNIVERSE."
  value       = kubernetes_namespace.universe.metadata[0].name
}
