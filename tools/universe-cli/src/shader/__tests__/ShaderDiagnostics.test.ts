import { ShaderDiagnostics } from "../ShaderDiagnostics.js";

describe("ShaderDiagnostics", () => {
  test("should analyze shader", () => {
    const diagnostics = new ShaderDiagnostics();
    const source = `
      void main() {
        gl_Position = vec4(1.0);
      }
    `;
    const report = diagnostics.analyze("test_shader", source);
    expect(report.shaderId).toBe("test_shader");
    expect(report.success).toBe(true);
  });

  test("should detect undefined variable", () => {
    const diagnostics = new ShaderDiagnostics();
    const source = `
      void main() {
        undefined_variable = 1.0;
      }
    `;
    const report = diagnostics.analyze("test_shader", source);
    expect(report.errors.length).toBeGreaterThan(0);
  });

  test("should detect missing precision", () => {
    const diagnostics = new ShaderDiagnostics();
    const source = `
      precision;
      void main() {
        gl_Position = vec4(1.0);
      }
    `;
    const report = diagnostics.analyze("test_shader", source);
    expect(report.warnings.length).toBeGreaterThan(0);
  });

  test("should format report", () => {
    const diagnostics = new ShaderDiagnostics();
    const source = "void main() {}";
    const report = diagnostics.analyze("test_shader", source);
    const formatted = diagnostics.formatReport(report);
    expect(formatted.length).toBeGreaterThan(0);
  });

  test("should clear report", () => {
    const diagnostics = new ShaderDiagnostics();
    const source = "void main() {}";
    diagnostics.analyze("test_shader", source);
    diagnostics.clearReport("test_shader");
    const retrieved = diagnostics.getReport("test_shader");
    expect(retrieved).toBeUndefined();
  });
});
