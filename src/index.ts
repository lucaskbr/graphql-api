import { startStandaloneServer } from "@apollo/server/standalone"
import { server } from "./server.js"

const PORT = 4000

async function startGraphqlServer() {

  startStandaloneServer(server, {
    listen: {
      port: PORT
    }
  })
}

startGraphqlServer();
console.log(`Running the server on port ${PORT}`)