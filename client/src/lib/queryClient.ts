import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

async function ensureSession(): Promise<string> {
  let sessionId = localStorage.getItem('sessionId');
  
  if (!sessionId) {
    const response = await fetch('/api/session', {
      method: 'POST',
      credentials: "include",
    });
    
    if (!response.ok) {
      throw new Error('Failed to create session');
    }
    
    const data = await response.json();
    sessionId = data.sessionId;
    localStorage.setItem('sessionId', sessionId);
  }
  
  return sessionId;
}

export async function apiRequest(
  url: string,
  options?: RequestInit,
): Promise<Response> {
  const headers: Record<string, string> = {
    ...((options?.headers as Record<string, string>) || {}),
  };

  if (options?.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  await ensureSession();

  const sessionId = localStorage.getItem('sessionId');
  if (sessionId && !headers['Authorization']) {
    headers['Authorization'] = `Bearer ${sessionId}`;
  }

  let res = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
  });

  if (res.status === 401) {
    localStorage.removeItem('sessionId');
    await ensureSession();
    
    const newSessionId = localStorage.getItem('sessionId');
    if (newSessionId) {
      headers['Authorization'] = `Bearer ${newSessionId}`;
    }
    
    res = await fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });
  }

  await throwIfResNotOk(res);
  return res;
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    await ensureSession();
    
    const sessionId = localStorage.getItem('sessionId');
    const headers: Record<string, string> = {};
    
    if (sessionId) {
      headers['Authorization'] = `Bearer ${sessionId}`;
    }

    let res = await fetch(queryKey.join("/") as string, {
      headers,
      credentials: "include",
    });

    if (res.status === 401) {
      localStorage.removeItem('sessionId');
      await ensureSession();
      
      const newSessionId = localStorage.getItem('sessionId');
      if (newSessionId) {
        headers['Authorization'] = `Bearer ${newSessionId}`;
      }
      
      res = await fetch(queryKey.join("/") as string, {
        headers,
        credentials: "include",
      });
    }

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
