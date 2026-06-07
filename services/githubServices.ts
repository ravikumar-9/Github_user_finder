const fetcher = async <T>(url: string): Promise<T> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("API Error");
  }

  return res.json();
};

export const searchUsers = (query: string) => {
  return fetcher<{ items: any[] }>(`/api/github/search?q=${query}`);
};

//Get user
export const getUser = (username: string) => {
  return fetcher<any>(`/api/github/user?username=${username}`);
};

//Get repos
export const getRepos = (username: string) => {
  return fetcher<any[]>(`/api/github/repos?username=${username}`);
};
