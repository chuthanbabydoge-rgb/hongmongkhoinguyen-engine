export class PackageVersion {
  static parse(version: string): { major: number; minor: number; patch: number; prerelease?: string } {
    const match = version.match(/^(\d+)\.(\d+)\.(\d+)(?:-(.+))?$/);
    if (!match) {
      throw new Error(`Invalid version format: ${version}`);
    }
    return {
      major: parseInt(match[1], 10),
      minor: parseInt(match[2], 10),
      patch: parseInt(match[3], 10),
      prerelease: match[4]
    };
  }

  static format(version: { major: number; minor: number; patch: number; prerelease?: string }): string {
    const base = `${version.major}.${version.minor}.${version.patch}`;
    return version.prerelease ? `${base}-${version.prerelease}` : base;
  }

  static satisfies(version: string, range: string): boolean {
    const v = this.parse(version);
    const r = this.parseRange(range);
    
    if (r.exact) {
      return version === r.exact;
    }

    if (r.minVersion) {
      const min = this.parse(r.minVersion);
      if (v.major < min.major) return false;
      if (v.major === min.major && v.minor < min.minor) return false;
      if (v.major === min.major && v.minor === min.minor && v.patch < min.patch) return false;
    }

    if (r.maxVersion) {
      const max = this.parse(r.maxVersion);
      if (v.major > max.major) return false;
      if (v.major === max.major && v.minor > max.minor) return false;
      if (v.major === max.major && v.minor === max.minor && v.patch > max.patch) return false;
    }

    return true;
  }

  static compare(a: string, b: string): number {
    const va = this.parse(a);
    const vb = this.parse(b);

    if (va.major !== vb.major) return va.major - vb.major;
    if (va.minor !== vb.minor) return va.minor - vb.minor;
    if (va.patch !== vb.patch) return va.patch - vb.patch;
    return 0;
  }

  private static parseRange(range: string): { exact?: string; minVersion?: string; maxVersion?: string } {
    if (range.startsWith("^")) {
      const version = range.slice(1);
      const parsed = this.parse(version);
      return {
        minVersion: version,
        maxVersion: `${parsed.major + 1}.0.0`
      };
    }

    if (range.startsWith("~")) {
      const version = range.slice(1);
      const parsed = this.parse(version);
      return {
        minVersion: version,
        maxVersion: `${parsed.major}.${parsed.minor + 1}.0`
      };
    }

    if (range.startsWith(">=")) {
      return { minVersion: range.slice(2) };
    }

    if (range.startsWith("<=")) {
      return { maxVersion: range.slice(2) };
    }

    if (range.startsWith(">")) {
      const parsed = this.parse(range.slice(1));
      return { minVersion: `${parsed.major}.${parsed.minor}.${parsed.patch + 1}` };
    }

    if (range.startsWith("<")) {
      return { maxVersion: range.slice(1) };
    }

    return { exact: range };
  }
}
