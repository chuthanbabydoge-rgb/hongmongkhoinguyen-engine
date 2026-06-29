export type LifecycleHookName =
  | "beforeInitialize"
  | "afterInitialize"
  | "beforeLoad"
  | "afterLoad"
  | "beforeStart"
  | "afterStart"
  | "beforeStop"
  | "afterStop"
  | "beforeDestroy"
  | "afterDestroy";

export interface LifecycleHook {
  name: LifecycleHookName;
  callback: () => Promise<void> | void;
}
