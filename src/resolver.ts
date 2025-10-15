import { User } from "./database.js"

const resolvers = (users: User[]) => {
  return {
    Query: {
      getUser: (_, args) => {
        const user = users.find(e => `${e.id}` === `${args.id}`);

        return user || null

      },
      listUsers: (_, args) => {
        const limit = args?.limit || Math.max(1, (users.length - 1))
        console.log(limit)
        return users.splice(0, limit);
      }
    }
  }
}

export { resolvers }