import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

export const graphqlBaseQuery: BaseQueryFn = async (args) => {
  const { document, variables } = args as {
    document: unknown;
    variables?: unknown;
  };

  const query =
    typeof document === "string" ? document : String(document ?? "");
  if (!query.trim()) {
    return {
      error: {
        status: "CUSTOM_ERROR",
        error: "Missing GraphQL query document",
      },
    };
  }

  const response = await fetch("/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(
      variables === undefined || variables === null
        ? { query }
        : { query, variables }
    ),
    credentials: "same-origin",
  });

  let json: {
    data?: unknown;
    errors?: { message: string }[];
  };

  try {
    json = (await response.json()) as typeof json;
  } catch {
    return {
      error: {
        status: "PARSING_ERROR",
        error: "Invalid JSON response",
      },
    };
  }

  if (!response.ok) {
    return {
      error: {
        status: response.status,
        data: json,
      },
    };
  }

  if (json.errors?.length) {
    return {
      error: {
        status: "CUSTOM_ERROR",
        error: json.errors.map((e) => e.message).join("; "),
      },
    };
  }

  if (json.data === undefined) {
    return {
      error: {
        status: "CUSTOM_ERROR",
        error: "Empty GraphQL response",
      },
    };
  }

  return { data: json.data };
};

export const api = createApi({
  reducerPath: "graphqlApi",
  baseQuery: graphqlBaseQuery,
  tagTypes: ["Form", "Response"],
  endpoints: () => ({}),
});
