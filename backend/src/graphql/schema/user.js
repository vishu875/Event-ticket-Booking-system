module.exports = `
  type User {
    _id: ID!
    fullName: String!
    email: String!
    password: String!
    createdEvents: [Event!]
  }

  input UserInput {
    fullName: String!
    email: String!
    password: String!
  }
`;
