import { TextureImporter } from "../TextureImporter.js";

describe("TextureImporter", () => {
  test("should import texture", async () => {
    const importer = new TextureImporter();
    const texture = await importer.import("/path/to/texture.png", "Diffuse");
    expect(texture).toBeDefined();
    expect(texture?.type).toBe("Diffuse");
  });

  test("should import with settings", async () => {
    const importer = new TextureImporter();
    const settings = { mipmaps: true, sRGB: true };
    const texture = await importer.import("/path/to/texture.png", "Diffuse", settings);
    expect(texture).toBeDefined();
    expect(texture?.mipmaps).toBe(true);
  });

  test("should import multiple", async () => {
    const importer = new TextureImporter();
    const textures = await importer.importMultiple(["/path/to/texture1.png", "/path/to/texture2.png"], "Diffuse");
    expect(textures.length).toBe(2);
  });
});
