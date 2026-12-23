
export const API_URL = "/api";

// Get customer authentication token
export function getToken() {
  return (
    localStorage.getItem("customer_token") ||
    localStorage.getItem("token") ||
    null
  );
}

export async function apiRequest(endpoint, options = {}) {
  const headers = {
    ...(options.headers || {}),
  };

  const token = getToken();

  // Attach JWT when available
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Set JSON content type for JSON requests
  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers["Content-Type"]
  ) {
    headers["Content-Type"] = "application/json";
  }

  // Normalize endpoint
  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const response = await fetch(
    `${API_URL}${normalizedEndpoint}`,
    {
      ...options,
      credentials: "include",
      headers,
    }
  );

  // Handle empty or non-JSON responses
  const responseText = await response.text();

  let data = {};

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    data = {
      message: responseText || "Invalid server response",
    };
  }

  // Handle API errors
  if (!response.ok) {
    const error = new Error(
      data.message || `Request failed with status ${response.status}`
    );

    error.status = response.status;
    error.data = data;

    console.error("API Error:", {
      status: response.status,
      endpoint: normalizedEndpoint,
      response: data,
    });

    throw error;
  }

  return data;
}
