export interface DiagnosticError {
  line: number;
  column: number;
  message: string;
  severity: "error" | "warning" | "info";
  code?: string;
}

export interface DiagnosticReport {
  shaderId: string;
  source: string;
  errors: DiagnosticError[];
  warnings: DiagnosticError[];
  info: DiagnosticError[];
  success: boolean;
}

export class ShaderDiagnostics {
  private reports = new Map<string, DiagnosticReport>();

  analyze(shaderId: string, source: string): DiagnosticReport {
    const errors: DiagnosticError[] = [];
    const warnings: DiagnosticError[] = [];
    const info: DiagnosticError[] = [];

    const lines = source.split("\n");
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Check for common GLSL errors
      if (line.includes("undefined")) {
        errors.push({
          line: i + 1,
          column: 0,
          message: "Undefined variable detected",
          severity: "error",
          code: "UNDEF_VAR"
        });
      }
      
      if (line.includes("precision") && !line.includes("highp") && !line.includes("mediump") && !line.includes("lowp")) {
        warnings.push({
          line: i + 1,
          column: 0,
          message: "Precision qualifier missing",
          severity: "warning",
          code: "MISSING_PRECISION"
        });
      }
      
      if (line.includes("gl_Position") && !line.includes("vec4")) {
        errors.push({
          line: i + 1,
          column: 0,
          message: "gl_Position must be vec4",
          severity: "error",
          code: "INVALID_GL_POSITION"
        });
      }
    }

    const report: DiagnosticReport = {
      shaderId,
      source,
      errors,
      warnings,
      info,
      success: errors.length === 0
    };

    this.reports.set(shaderId, report);
    return report;
  }

  getReport(shaderId: string): DiagnosticReport | undefined {
    return this.reports.get(shaderId);
  }

  clearReport(shaderId: string): void {
    this.reports.delete(shaderId);
  }

  clearAll(): void {
    this.reports.clear();
  }

  formatError(error: DiagnosticError): string {
    const severity = error.severity.toUpperCase();
    return `[${severity}] Line ${error.line}, Column ${error.column}: ${error.message}${error.code ? ` (${error.code})` : ""}`;
  }

  formatReport(report: DiagnosticReport): string[] {
    const lines: string[] = [];
    lines.push(`Shader: ${report.shaderId}`);
    lines.push(`Success: ${report.success}`);
    
    if (report.errors.length > 0) {
      lines.push(`Errors (${report.errors.length}):`);
      for (const error of report.errors) {
        lines.push(`  ${this.formatError(error)}`);
      }
    }
    
    if (report.warnings.length > 0) {
      lines.push(`Warnings (${report.warnings.length}):`);
      for (const warning of report.warnings) {
        lines.push(`  ${this.formatError(warning)}`);
      }
    }
    
    if (report.info.length > 0) {
      lines.push(`Info (${report.info.length}):`);
      for (const info of report.info) {
        lines.push(`  ${this.formatError(info)}`);
      }
    }
    
    return lines;
  }
}
