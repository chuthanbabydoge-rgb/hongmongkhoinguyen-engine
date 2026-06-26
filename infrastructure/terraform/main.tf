resource "kubernetes_namespace" "universe" {
  metadata {
    name = "universe"
  }
}

resource "kubernetes_deployment" "auth_service" {
  metadata {
    name      = "auth-service"
    namespace = kubernetes_namespace.universe.metadata[0].name
  }

  spec {
    replicas = 1

    selector {
      match_labels = {
        app = "auth-service"
      }
    }

    template {
      metadata {
        labels = {
          app = "auth-service"
        }
      }

      spec {
        container {
          image = "universe/auth-service:latest"
          name  = "auth-service"

          port {
            container_port = 4000
          }

          env {
            name  = "PORT"
            value = "4000"
          }
        }
      }
    }
  }
}
