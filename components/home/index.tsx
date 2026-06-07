"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import useDebounce from "@/hooks/useDebounce";
import { useSearchUsers } from "@/hooks/useSearchUsers";

import SearchDropdown from "../ui/searchDropdown";

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const { data, isLoading } = useSearchUsers(debouncedSearchTerm);

  return (
    <main className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10">
        {/* Hero */}
        <div className="space-y-4 text-center">
          <h1 className="text-5xl font-bold tracking-tight">
            GitHub Dashboard
          </h1>

          <p className="max-w-2xl text-lg text-muted-foreground">
            Search GitHub users, explore repositories, and analyze developer
            profiles.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search GitHub usernames..."
              className="h-14 rounded-2xl pl-12 text-base"
            />
          </div>

          {/* Loading */}
          {isLoading && (
            <Card className="absolute z-50 mt-3 w-full space-y-4 rounded-2xl p-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />

                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
              ))}
            </Card>
          )}

          {/* Results */}
          {data?.items?.length ? <SearchDropdown users={data.items} /> : null}
        </div>

        {/* Bottom Cards */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="rounded-2xl p-6">
            <h3 className="text-2xl font-bold">Fast Search</h3>

            <p className="mt-2 text-muted-foreground">
              Debounced GitHub user search with smooth UX.
            </p>
          </Card>

          <Card className="rounded-2xl p-6">
            <h3 className="text-2xl font-bold">Repo Insights</h3>

            <p className="mt-2 text-muted-foreground">
              Explore repositories, stars, forks, and languages.
            </p>
          </Card>

          <Card className="rounded-2xl p-6">
            <h3 className="text-2xl font-bold">Developer Analytics</h3>

            <p className="mt-2 text-muted-foreground">
              Analyze GitHub profiles with a modern dashboard.
            </p>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
