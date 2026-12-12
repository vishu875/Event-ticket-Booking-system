// Import necessary modules
const express = require("express");
const bodyParser = require("body-parser");
const { createHandler } = require("graphql-http/lib/use/express");
const { ruruHTML } = require("ruru/server");

// Import custom modules
const connectDB = require("./config/db");
const graphQlSchema = require("./graphql/schema/index");
const graphQlResolvers = require("./graphql/resolvers/index");
const isAuth = require("./middleware/is-auth");

// Initialize Express application
const app = express();
app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST,GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(isAuth);

// Set up GraphQL endpoint and UI
app.use(
  "/graphql",
  createHandler({
    schema: graphQlSchema,
    rootValue: graphQlResolvers,
    context: (request) => {
      return {
        isAuth: request.raw.isAuth,
        userId: request.raw.userId,
      };
    },
    graphiql: true,
  })
);
app.get("/ui", (_req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});

// Connect to the database
connectDB();

// Start the server
app.listen(3000, () => {
  console.log("GraphQL UI available at http://localhost:3000/ui");
});
