import { useQuery } from "@tanstack/react-query";
import { getUser } from "../services/githubServices";

export const useGithubUser = (username: string) => {
  return useQuery({
    queryKey: ["user", username],
    queryFn: () => getUser(username),
    enabled: !!username,
  });
};
