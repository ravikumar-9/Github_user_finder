"use client";

import { useParams } from "next/navigation";

import UserCard from "@/components/github/userCard";
import RepoList from "@/components/github/repoList";

import { useGithubUser } from "@/hooks/useGithubUser";
import { useGithubRepos } from "@/hooks/useGithubRepos";

import { Skeleton } from "@/components/ui/skeleton";

const UserPage = () => {
  const params = useParams();

  const username = params.username as string;

  const {
    data: user,
    isLoading: userLoading,
    error: userError,
  } = useGithubUser(username);

  const {
    data: repos,
    isLoading: reposLoading,
    error: reposError,
  } = useGithubRepos(username);

  if (userLoading || reposLoading) {
    return (
      <main className="min-h-screen px-4 py-10">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* User Skeleton */}
          <div className="flex items-center gap-5 rounded-2xl border p-6">
            <Skeleton className="h-28 w-28 rounded-full" />

            <div className="flex-1 space-y-3">
              <Skeleton className="h-8 w-52" />
              <Skeleton className="h-4 w-80" />

              <div className="flex gap-4">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>
          </div>

          {/* Repo Skeletons */}
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="rounded-2xl border p-5">
                <div className="space-y-3">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (userError || reposError || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="space-y-3 text-center">
          <h1 className="text-3xl font-bold">User Not Found</h1>

          <p className="text-muted-foreground">
            Could not find the requested GitHub user.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* User Info */}
        <UserCard user={user} />

        {/* Repositories */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Repositories</h2>

            <span className="text-muted-foreground">
              {repos?.length || 0} repositories
            </span>
          </div>

          <RepoList repos={repos || []} />
        </div>
      </div>
    </main>
  );
};

export default UserPage;
