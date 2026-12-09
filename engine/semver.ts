export interface SemVer {
  readonly major: number;
  readonly minor: number;
  readonly patch: number;
  readonly prerelease: ReadonlyArray<string | number>;
  readonly build: ReadonlyArray<string>;
  readonly raw: string;
}

export interface Comparator {
  readonly operator: "=" | "<" | "<=" | ">" | ">=";
  readonly version: SemVer;
}

export interface VersionRange {
  readonly raw: string;
  readonly alternatives: ReadonlyArray<ReadonlyArray<Comparator>>;
}

const VERSION_RE = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/;

function parsePrerelease(input: string | undefined): Array<string | number> {
  if (!input) {
    return [];
  }

  return input.split(".").map((part) => {
    const number = Number(part);
    return /^\d+$/.test(part) && Number.isSafeInteger(number) ? number : part;
  });
}

export function parse(input: string): SemVer {
  const match = VERSION_RE.exec(input.trim());
  if (!match) {
    throw new TypeError(`Invalid semantic version: ${input}`);
  }

  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    prerelease: parsePrerelease(match[4]),
    build: match[5]?.split(".") ?? [],
    raw: input.trim()
  };
}

function compareIdentifier(left: string | number, right: string | number): number {
  if (typeof left === "number" && typeof right === "number") {
    return left - right;
  }

  if (typeof left === "number") {
    return -1;
  }

  if (typeof right === "number") {
    return 1;
  }

  return left < right ? -1 : left > right ? 1 : 0;
}

export function compare(left: SemVer, right: SemVer): number {
  for (const key of ["major", "minor", "patch"] as const) {
    const difference = left[key] - right[key];
    if (difference !== 0) {
      return difference;
    }
  }

  if (left.prerelease.length === 0 && right.prerelease.length === 0) {
    return 0;
  }

  if (left.prerelease.length === 0) {
    return 1;
  }

  if (right.prerelease.length === 0) {
    return -1;
  }

  const length = Math.max(left.prerelease.length, right.prerelease.length);
  for (let index = 0; index < length; index += 1) {
    const leftIdentifier = left.prerelease[index];
    const rightIdentifier = right.prerelease[index];

    if (leftIdentifier === undefined) {
      return -1;
    }

    if (rightIdentifier === undefined) {
      return 1;
    }

    const difference = compareIdentifier(leftIdentifier, rightIdentifier);
    if (difference !== 0) {
      return difference;
    }
  }

  return 0;
}

interface PartialVersion {
  major: number;
  minor: number;
  patch: number;
  prerelease: Array<string | number>;
  build: string[];
  precision: 1 | 2 | 3;
  wildcard: boolean;
}

const PARTIAL_VERSION_RE =
  /^v?(\d+|x|X|\*)(?:\.(\d+|x|X|\*))?(?:\.(\d+|x|X|\*))?(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/;

function parsePartial(input: string): PartialVersion | null {
  const match = PARTIAL_VERSION_RE.exec(input.trim());
  if (!match) {
    return null;
  }

  const parts = [match[1], match[2], match[3]] as const;
  const wildcardIndex = parts.findIndex(
    (part) => part === undefined || part === "x" || part === "X" || part === "*"
  );
  const precision = (wildcardIndex === -1 ? 3 : Math.max(wildcardIndex, 1)) as 1 | 2 | 3;
  const values = parts.slice(0, precision).map((part) => Number(part ?? 0));
  const wildcard = parts.some((part) => part === "x" || part === "X" || part === "*");

  return {
    major: values[0] ?? 0,
    minor: values[1] ?? 0,
    patch: values[2] ?? 0,
    prerelease: parsePrerelease(match[4]),
    build: match[5]?.split(".") ?? [],
    precision,
    wildcard
  };
}

function exact(version: PartialVersion): SemVer {
  return {
    major: version.major,
    minor: version.minor,
    patch: version.patch,
    prerelease: version.prerelease,
    build: version.build,
    raw: `${version.major}.${version.minor}.${version.patch}${version.prerelease.length ? `-${version.prerelease.join(".")}` : ""}`
  };
}

function upperForCaret(version: PartialVersion): SemVer {
  if (version.precision === 1) {
    return exact({ ...version, major: version.major + 1, minor: 0, patch: 0, prerelease: [] });
  }

  if (version.major > 0) {
    return exact({ ...version, major: version.major + 1, minor: 0, patch: 0, prerelease: [] });
  }

  if (version.precision === 2 || version.minor > 0) {
    return exact({ ...version, minor: version.minor + 1, patch: 0, prerelease: [] });
  }

  return exact({ ...version, patch: version.patch + 1, prerelease: [] });
}

function upperForTilde(version: PartialVersion): SemVer {
  if (version.precision === 1) {
    return exact({ ...version, major: version.major + 1, minor: 0, patch: 0, prerelease: [] });
  }

  return exact({ ...version, minor: version.minor + 1, patch: 0, prerelease: [] });
}

function upperForWildcard(version: PartialVersion): SemVer {
  if (version.precision === 1) {
    return exact({ ...version, major: version.major + 1, minor: 0, patch: 0, prerelease: [] });
  }

  if (version.precision === 2) {
    return exact({ ...version, minor: version.minor + 1, patch: 0, prerelease: [] });
  }

  return exact({ ...version, patch: version.patch + 1, prerelease: [] });
}

function comparator(operator: Comparator["operator"], version: SemVer): Comparator {
  return { operator, version };
}

function expandToken(token: string): Comparator[] {
  if (token === "*" || token === "x" || token === "X") {
    return [];
  }

  const match = /^(<=|>=|<|>|=|~|\^)?(.+)$/.exec(token);
  if (!match) {
    throw new TypeError(`Invalid version comparator: ${token}`);
  }

  const operator = match[1] ?? "";
  const partial = parsePartial(match[2] ?? "");
  if (!partial) {
    throw new TypeError(`Invalid version comparator: ${token}`);
  }

  if (partial.wildcard && (operator === "" || operator === "=")) {
    return [
      comparator(">=", exact({ ...partial, prerelease: [] })),
      comparator("<", upperForWildcard(partial))
    ];
  }

  switch (operator) {
    case "":
      return [comparator(">=", exact(partial)), comparator("<", upperForCaret(partial))];
    case "=":
      return [comparator("=", exact(partial))];
    case "~":
      return [comparator(">=", exact(partial)), comparator("<", upperForTilde(partial))];
    case "^":
      return [comparator(">=", exact(partial)), comparator("<", upperForCaret(partial))];
    case "<":
    case "<=":
    case ">":
    case ">=":
      return [comparator(operator, exact(partial))];
    default:
      throw new TypeError(`Invalid version operator: ${operator}`);
  }
}

function splitRangeGroup(group: string): string[] {
  return group
    .replace(/,/g, " ")
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0);
}

export function parseRange(input: string): VersionRange {
  const raw = input.trim();
  if (raw.length === 0 || raw === "*" || raw === "x" || raw === "X") {
    return { raw, alternatives: [[]] };
  }

  const alternatives = raw.split("||").map((group) => {
    const tokens = splitRangeGroup(group);
    if (tokens.length === 0) {
      throw new TypeError(`Invalid version range: ${input}`);
    }

    return tokens.flatMap((token) => expandToken(token));
  });

  return { raw, alternatives };
}

function matchesComparator(version: SemVer, candidate: Comparator): boolean {
  const difference = compare(version, candidate.version);

  switch (candidate.operator) {
    case "=":
      return difference === 0;
    case "<":
      return difference < 0;
    case "<=":
      return difference <= 0;
    case ">":
      return difference > 0;
    case ">=":
      return difference >= 0;
  }
}

function allowsPrerelease(version: SemVer, comparators: ReadonlyArray<Comparator>): boolean {
  if (version.prerelease.length === 0) {
    return true;
  }

  return comparators.some(
    (candidate) =>
      candidate.version.prerelease.length > 0 &&
      candidate.version.major === version.major &&
      candidate.version.minor === version.minor &&
      candidate.version.patch === version.patch
  );
}

export function satisfies(version: SemVer, range: VersionRange): boolean {
  return range.alternatives.some(
    (comparators) =>
      allowsPrerelease(version, comparators) &&
      comparators.every((candidate) => matchesComparator(version, candidate))
  );
}

export function matches(version: string, range: string): boolean {
  return satisfies(parse(version), parseRange(range));
}
