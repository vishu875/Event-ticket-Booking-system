module.exports = `
  type RootQuery {
    events: [Event!]!
    bookings: [Booking!]!
    login(loginInput: LoginInput): AuthData!
    getUserInfo: User!
  }

  type RootMutation {
    register(userInput: UserInput): User
    createEvent(eventInput: EventInput): Event
    bookEvent(eventId: ID!): Booking!
    cancelBooking(bookingId: ID!): Event!
  }

  schema {
    query: RootQuery
    mutation: RootMutation
  }
`;
