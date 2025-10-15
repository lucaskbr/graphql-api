import { describe, test, expect } from "vitest"
import { resolvers } from "../src/resolver"

describe("Resolvers", () => {
  describe("listUsers", () => {
    test('Should start the database with a empty list', () => {
      const result = resolvers([]).Query.listUsers({}, {});
      expect(result).toEqual([])
    });
    test('Should get all the users in the database ', () => {
      const user = {
        id: 1,
        age: 19,
        email: "test@hotmail.com",
        name: "diego"
      }

      const result = resolvers([user]).Query.listUsers({}, {});
      expect(result).toEqual([user])
    });
    describe("limit", () => {
      test('Should use limit paramete when passed as argument', () => {
        const user = {
          id: 1,
          age: 19,
          email: "test@hotmail.com",
          name: "diego"
        }

        const result = resolvers([user, { ...user, id: 2 }]).Query.listUsers({}, { limit: 2 });
        expect(result).toEqual([user, { ...user, id: 2 }])
      });
    });
  })
  describe("getUser", () => {
    test('Should not return a user that doesnt exists ', () => {
      const user = {
        id: 1,
        age: 19,
        email: "test@hotmail.com",
        name: "diego"
      }

      const result = resolvers([user]).Query.getUser({}, { id: 2 });
      expect(result).toEqual(null)
    });
    test('Should return a user that exists ', () => {
      const user = {
        id: 1,
        age: 19,
        email: "test@hotmail.com",
        name: "diego"
      }

      const result = resolvers([user]).Query.getUser({}, { id: 1 });
      expect(result).toEqual(user)
    });
  });
})

