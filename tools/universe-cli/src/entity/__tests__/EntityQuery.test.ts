import { EntityFactory } from "../EntityFactory.js";
import { EntityQuery } from "../EntityQuery.js";

describe("EntityQuery", () => {
  test("should create query", () => {
    const entities = [EntityFactory.createEmpty("test", "Test")];
    const query = new EntityQuery(entities);
    expect(query).toBeDefined();
  });

  test("should find by id", () => {
    const entity = EntityFactory.createEmpty("test", "Test");
    const query = new EntityQuery([entity]);
    const found = query.find(entity.id);
    expect(found).toBeDefined();
  });

  test("should find by name", () => {
    const entity = EntityFactory.createEmpty("test", "Test");
    const query = new EntityQuery([entity]);
    const found = query.findByName("test");
    expect(found).toBeDefined();
  });

  test("should query all", () => {
    const entities = [EntityFactory.createEmpty("test1", "Test1"), EntityFactory.createEmpty("test2", "Test2")];
    const query = new EntityQuery(entities);
    const all = query.all();
    expect(all.length).toBe(2);
  });
});
