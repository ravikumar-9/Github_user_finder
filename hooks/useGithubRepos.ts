import { useQuery } from "@tanstack/react-query";
import { getRepos } from "../services/githubServices";

export const useGithubRepos = (username: string) => {
  return useQuery({
    queryKey: ["repos", username],
    queryFn: () => getRepos(username),
    enabled: !!username,
  });
};
