import {
  BaseQueryFn,
  FetchArgs,
  createApi,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { MMKV } from "react-native-mmkv";

export const storage = new MMKV();

const baseQuery = fetchBaseQuery({
  baseUrl: "https://aapsuj.accevate.co/flutter-api/",
  prepareHeaders: (headers) => {
    headers.set("accept", "application/json");

    // Fetch token at request time
    const token = storage.getString("token");
    console.log(token)
    const parsedUser = token ? JSON.parse(token) : null;

    if (parsedUser) {
      headers.set("Authorization", parsedUser);
    }

    return headers;
  },
});

const baseQueryWithInterceptor: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    console.log("Unauthorized request. Handle token refresh or logout.", result.error);
    // Here you could implement token refresh or logout logic
  }

  return result;
};

export const api = createApi({
  baseQuery: baseQueryWithInterceptor,
  endpoints: () => ({}),
});
