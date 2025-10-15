import { resolvers } from "./resolver.js"
import { users } from "./database.js"
import { ApolloServer } from "@apollo/server"

const typeDefs = `#graphql

  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
  }

  type Query {
    getUser(id: ID!): User
    listUsers(limit: Int): [User!]!
  }
`

const server = new ApolloServer({
  typeDefs,
  resolvers: resolvers(users),
});

export { server }