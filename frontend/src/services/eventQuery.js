const GET_ALL_EVENTS_QUERY = `
    query {
        events {
            _id
            title
            description
            date
            price
            creator {
                _id
                email
            }
        }
    }
`;

const CREATE_EVENT_MUTATION = `
    mutation CreateEvent($eventInput: EventInput!) {
        createEvent(eventInput: $eventInput) {
            _id
            title
            description
            date
            price
            creator {
                _id
                email
            }
        }
    }
`;

const BOOK_EVENT_MUTATION = `
    mutation BookEvent($eventId: ID!) {
        bookEvent(eventId: $eventId) {
            _id
            createdAt
            updatedAt
        }
    }
`;

export { GET_ALL_EVENTS_QUERY, CREATE_EVENT_MUTATION, BOOK_EVENT_MUTATION };
