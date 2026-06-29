import { TextureCompression } from "../TextureCompression.js";

describe("TextureCompression", () => {
  test("should get supported formats", () => {
    const formats = TextureCompression.getSupportedFormats();
    expect(formats.length).toBeGreaterThan(0);
    expect(formats).toContain("none");
    expect(formats).toContain("bc1");
  });

  test("should check format support", () => {
    expect(TextureCompression.isFormatSupported("bc1")).toBe(true);
    expect(TextureCompression.isFormatSupported("none")).toBe(false);
  });

  test("should get compression ratio", () => {
    const ratio = TextureCompression.getCompressionRatio("bc1");
    expect(ratio).toBe(6);
  });

  test("should estimate compressed size", () => {
    const size = TextureCompression.estimateCompressedSize(512, 512, "bc1");
    expect(size).toBeLessThan(512 * 512 * 4);
  });
});
