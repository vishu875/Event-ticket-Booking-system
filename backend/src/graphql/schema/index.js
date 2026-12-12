const { buildSchema } = require("graphql");
const user = require("./user");
const event = require("./event");
const booking = require("./booking");
const auth = require("./auth");
const root = require("./root");

const typeDefs = `
  ${user}
  ${event}
  ${booking}
  ${auth}
  ${root}
`;

module.exports = buildSchema(typeDefs);
