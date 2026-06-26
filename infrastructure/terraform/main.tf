resource "kubernetes_namespace" "hongmongkhoinguyen" {
  metadata {
    name = "hongmongkhoinguyen"
  }
}

resource "kubernetes_deployment" "auth_service" {
  metadata {
    name      = "auth-service"
    namespace = kubernetes_namespace.hongmongkhoinguyen.metadata[0].name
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
          image = "hongmongkhoinguyen/auth-service:latest"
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
