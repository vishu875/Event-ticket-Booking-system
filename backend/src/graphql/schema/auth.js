module.exports = `
  type AuthData {
    userId: ID!
    token: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }
`;
