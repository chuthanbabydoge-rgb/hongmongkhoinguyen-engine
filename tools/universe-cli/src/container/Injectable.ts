export function Injectable(): ClassDecorator {
  return (target: Function) => {
    return target as unknown as void;
  };
}
