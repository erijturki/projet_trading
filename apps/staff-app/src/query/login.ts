import { gql } from "@apollo/client";

export const AuthPayload = gql`
  fragment AuthPayload on User {
    id
    firstName
    lastName
    isAdmin
    email
    direction
    mode
    phoneNumber
    language
    profileImage
    role {
      id
      name
      scopesGroups {
        id
        name
        slug
        scopes {
          id
          slug
          nameEn
          nameFr
          granted
        }
      }
    }
  }
`;

export const loginDataFields = gql`
  ${AuthPayload}
  fragment LoginDataFields on LoginData {
    token
    user {
      ...AuthPayload
    }
  }
`;

export const MeQuery = gql`
  query Me {
    me {
      id
      firstName
      email
      language
    }
  }
`;
