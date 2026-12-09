import { reportIssue } from "../health.js";

import type { HealthIssue } from "../health.js";

export function reportError(scope: string, error: unknown, id = scope): HealthIssue {
  return reportIssue(scope, error, id);
}
