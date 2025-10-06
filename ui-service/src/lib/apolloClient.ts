//ui-service/lib/apolloClient.ts
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    // CHANGED: env already contains /graphql
    uri: process.env.NEXT_PUBLIC_API_URL,
    headers: {
      "Content-Type": "application/json",
      "apollo-require-preflight": "true",
    },
  }),
  cache: new InMemoryCache(),
});

export default client;


