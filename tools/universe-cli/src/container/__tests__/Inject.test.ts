import { Inject, getInjectionMetadata } from "../Inject.js";

describe("Inject decorator", () => {
  test("should store injection metadata", () => {
    class TestService {
      constructor(@Inject("Dependency") public readonly dep: unknown) {}
    }
    
    const metadata = getInjectionMetadata(TestService);
    expect(metadata.get(0)).toBe("Dependency");
  });

  test("should return empty map for class without injections", () => {
    class TestService {
      constructor() {}
    }
    
    const metadata = getInjectionMetadata(TestService);
    expect(metadata.size).toBe(0);
  });

  test("should store multiple injection metadata", () => {
    class TestService {
      constructor(
        @Inject("Dependency1") public readonly dep1: unknown,
        @Inject("Dependency2") public readonly dep2: unknown
      ) {}
    }
    
    const metadata = getInjectionMetadata(TestService);
    expect(metadata.get(0)).toBe("Dependency1");
    expect(metadata.get(1)).toBe("Dependency2");
  });
});
