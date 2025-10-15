import { describe, test, expect } from "vitest"
import { server } from "../src/server"

describe("E2E test", () => {
  test('should get list of users', async () => {
    const response = await server.executeOperation({
      query: `query ListUsers($limit: Int) {
    listUsers(limit: $limit) {
      id
    }
  }`,
      variables: { limit: 1 },
    });
    expect(response.body.singleResult.data).toBeTypeOf("object")
  })
  test('should throw an error when field doesnt exists', async () => {
    const response = await server.executeOperation({
      query: `query ListUsers($limit: Int) {
    listUsers(limit: $limit) {
      id,
      doesntExists
    }
  }`,
      variables: { limit: 1 },
    });
    expect(response.body.singleResult.errors).toBeTypeOf("object")
  })
})


// query SayHelloWorld($name: String) { hello(name: $name) }