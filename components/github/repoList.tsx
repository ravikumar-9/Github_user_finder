"use client";

import { useMemo, useState } from "react";

import { GithubRepo } from "@/types/github";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Props {
  repos: GithubRepo[];
}

const RepoList = ({ repos }: Props) => {
  const [search, setSearch] = useState("");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [sortBy, setSortBy] = useState<
    "stars" | "forks" | "updated"
  >("stars");

  const [starFilter, setStarFilter] =
    useState("All");

  const [repoType, setRepoType] =
    useState("All");

  const [recentActivity, setRecentActivity] =
    useState(false);

  // Unique Languages
  const languages = useMemo(() => {
    const langs = repos
      .map((repo) => repo.language)
      .filter(Boolean);

    return ["All", ...new Set(langs)] as string[];
  }, [repos]);

  // Filter + Sort
  const filteredRepos = useMemo(() => {
    let filtered = [...repos];

    // Search
    if (search.trim()) {
      filtered = filtered.filter((repo) =>
        repo.name
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    // Language
    if (languageFilter !== "All") {
      filtered = filtered.filter(
        (repo) => repo.language === languageFilter
      );
    }

    // Stars Filter
    if (starFilter === "50+") {
      filtered = filtered.filter(
        (repo) => repo.stargazers_count >= 50
      );
    }

    if (starFilter === "100+") {
      filtered = filtered.filter(
        (repo) => repo.stargazers_count >= 100
      );
    }

    if (starFilter === "500+") {
      filtered = filtered.filter(
        (repo) => repo.stargazers_count >= 500
      );
    }

    // Repo Type
    if (repoType === "Forked") {
      filtered = filtered.filter((repo) => repo.forks > 0);
    }

    if (repoType === "Original") {
      filtered = filtered.filter(
        (repo) => repo.forks === 0
      );
    }

    // Recently Active
    if (recentActivity) {
      const last30Days = new Date();
      last30Days.setDate(last30Days.getDate() - 30);

      filtered = filtered.filter(
        (repo) =>
          new Date(repo.updated_at) > last30Days
      );
    }

    // Sorting
    if (sortBy === "stars") {
      filtered.sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count
      );
    }

    if (sortBy === "forks") {
      filtered.sort((a, b) => b.forks - a.forks);
    }

    if (sortBy === "updated") {
      filtered.sort(
        (a, b) =>
          new Date(b.updated_at).getTime() -
          new Date(a.updated_at).getTime()
      );
    }

    return filtered;
  }, [
    repos,
    search,
    languageFilter,
    sortBy,
    starFilter,
    repoType,
    recentActivity,
  ]);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="rounded-2xl border bg-card p-5 space-y-4">
        {/* Top Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <Input
            placeholder="Search repositories..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="lg:max-w-sm"
          />

          {/* Sort */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={
                sortBy === "stars"
                  ? "default"
                  : "outline"
              }
              onClick={() => setSortBy("stars")}
            >
              ⭐ Stars
            </Button>

            <Button
              variant={
                sortBy === "forks"
                  ? "default"
                  : "outline"
              }
              onClick={() => setSortBy("forks")}
            >
              🍴 Forks
            </Button>

            <Button
              variant={
                sortBy === "updated"
                  ? "default"
                  : "outline"
              }
              onClick={() => setSortBy("updated")}
            >
              🕒 Updated
            </Button>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-wrap gap-3">
          {/* Language */}
          <select
            value={languageFilter}
            onChange={(e) =>
              setLanguageFilter(e.target.value)
            }
            className="h-10 rounded-md border bg-background px-3 text-sm"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>

          {/* Stars */}
          <select
            value={starFilter}
            onChange={(e) =>
              setStarFilter(e.target.value)
            }
            className="h-10 rounded-md border bg-background px-3 text-sm"
          >
            <option value="All">
              All Stars
            </option>

            <option value="50+">
              50+ Stars
            </option>

            <option value="100+">
              100+ Stars
            </option>

            <option value="500+">
              500+ Stars
            </option>
          </select>

          {/* Repo Type */}
          <select
            value={repoType}
            onChange={(e) =>
              setRepoType(e.target.value)
            }
            className="h-10 rounded-md border bg-background px-3 text-sm"
          >
            <option value="All">
              All Repositories
            </option>

            <option value="Original">
              Original
            </option>

            <option value="Forked">
              Forked
            </option>
          </select>

          {/* Recent Activity */}
          <Button
            variant={
              recentActivity
                ? "default"
                : "outline"
            }
            onClick={() =>
              setRecentActivity(
                (prev) => !prev
              )
            }
          >
            🔥 Recently Active
          </Button>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Repositories
        </h2>

        <span className="text-muted-foreground">
          {filteredRepos.length} repositories
        </span>
      </div>

      {/* Empty State */}
      {!filteredRepos.length && (
        <div className="rounded-2xl border p-10 text-center">
          <h3 className="text-xl font-semibold">
            No repositories found
          </h3>

          <p className="mt-2 text-muted-foreground">
            Try changing filters or search query.
          </p>
        </div>
      )}

      {/* Repo Cards */}
      <div className="grid gap-4">
        {filteredRepos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            className="rounded-2xl border bg-card p-5 transition-all hover:bg-muted"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">
                  {repo.name}
                </h2>

                {repo.description && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    {repo.description}
                  </p>
                )}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>
                  ⭐ {repo.stargazers_count}
                </span>

                <span>
                  🍴 {repo.forks}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-5 flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary" />

                <span className="text-muted-foreground">
                  {repo.language || "Unknown"}
                </span>
              </div>

              <span className="text-muted-foreground">
                Updated{" "}
                {new Date(
                  repo.updated_at
                ).toLocaleDateString()}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default RepoList;