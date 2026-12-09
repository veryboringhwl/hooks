export const DAEMON_ACTIONS = [
  "install",
  "install-enable",
  "enable",
  "disable",
  "uninstall",
  "forget",
  "restart"
] as const;

export type DaemonAction = (typeof DAEMON_ACTIONS)[number];
