
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// Centralized API request function
export const request = async (endpoint, options = {}) => {
    const {
        method = "GET",
        body,
        params,
        headers = {},
        credentials = "include",
        signal,
    } = options;

    // Build query parameters
    const query = params
        ? new URLSearchParams(
            Object.entries(params).filter(
                ([, value]) => value !== undefined && value !== null
            )
        ).toString()
        : "";

    const url = `${BASE_URL}${endpoint}${query ? `?${query}` : ""}`;

    // Detect FormData
    const isFormData =
        typeof FormData !== "undefined" && body instanceof FormData;

    // Prepare request configuration
    const config = {
        method,
        credentials,
        headers: {
            ...(body !== undefined && body !== null && !isFormData
                ? { "Content-Type": "application/json" }
                : {}),
            ...headers,
        },
        ...(signal && { signal }),
    };

    // Add request body only when provided
    if (body !== undefined && body !== null) {
        config.body = isFormData ? body : JSON.stringify(body);
    }

    // Send request
    const response = await fetch(url, config);

    // Handle response
    const contentType = response.headers.get("content-type") || "";

    let data = null;

    if (response.status !== 204) {
        const text = await response.text();

        if (text) {
            if (contentType.includes("application/json")) {
                try {
                    data = JSON.parse(text);
                } catch {
                    data = text;
                }
            } else {
                data = text;
            }
        }
    }

    // Centralized error handling
    if (!response.ok) {
        const error = new Error(
            data?.message || `Request failed: ${response.status}`
        );

        error.status = response.status;
        error.data = data;

        throw error;
    }

    return data;
};
