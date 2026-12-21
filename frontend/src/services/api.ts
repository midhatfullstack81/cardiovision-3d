"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// Returns the built-in data at once, then the API's copy if the backend answers.
export function useApi<T>(path: string, fallback: T): T {
  const [data, setData] = useState(fallback);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/v1${path}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(setData)
      .catch(() => {
        // Backend off or unreachable: keep the built-in data.
      });
    return () => controller.abort();
  }, [path]);

  return data;
}
