export interface ContainerProvider<T = unknown> {
  (): T;
}
