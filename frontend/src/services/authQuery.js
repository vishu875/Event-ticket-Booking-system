const LOGIN_QUERY = `
    query login($loginInput: LoginInput!) {
        login(loginInput: $loginInput) {
            userId
            token
        }
    }
`;

const REGISTER_QUERY = `
    mutation register($userInput: UserInput!) {
        register(userInput: $userInput) {
            _id
            fullName
            email
        }
    }
`;

const GET_USER_INFO_QUERY = `
    query {
        getUserInfo {
            _id
            fullName
            email
        }
    }
`;

export { LOGIN_QUERY, REGISTER_QUERY, GET_USER_INFO_QUERY };
