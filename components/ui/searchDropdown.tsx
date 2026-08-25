import Link from "next/link";
import { GithubSearchUser } from "@/types/github";

interface Props {
  users: GithubSearchUser[];
}

const SearchDropdown = ({ users }: Props) => {
  return (
    <div className="absolute z-50 mt-3 max-h-100 w-full overflow-y-auto overscroll-contain rounded-2xl border bg-background shadow-xl">
      {users.map((user) => (
        <Link
          href={`/user/${user.login}`}
          key={user.id}
          className="flex items-center gap-4 border-b p-4 transition-colors hover:bg-muted last:border-none"
        >
          <img
            src={user.avatar_url}
            alt={user.login}
            className="h-12 w-12 shrink-0 rounded-full"
          />

          <div className="flex min-w-0 flex-col">
            <span className="truncate font-semibold">{user.login}</span>

            <span className="text-sm text-muted-foreground">
              View GitHub Profile
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SearchDropdown;
