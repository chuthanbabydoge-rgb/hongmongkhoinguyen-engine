const injectionMetadata = new WeakMap<Function, Map<number, unknown>>();

export function Inject(token: unknown) {
  return (target: object, _propertyKey: string | symbol | undefined, parameterIndex: number) => {
    const ctor = target as Function;
    const metadata = injectionMetadata.get(ctor) ?? new Map<number, unknown>();
    metadata.set(parameterIndex, token);
    injectionMetadata.set(ctor, metadata);
  };
}

export function getInjectionMetadata(target: Function): Map<number, unknown> {
  return injectionMetadata.get(target) ?? new Map<number, unknown>();
}
