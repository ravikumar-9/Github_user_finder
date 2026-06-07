import { GithubUser } from "@/types/github";

interface Props {
  user: GithubUser;
}

const UserCard = ({ user }: Props) => {
  return (
    <div className="rounded-3xl border bg-card p-6 shadow-sm">
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        {/* Avatar */}
        <img
          src={user.avatar_url}
          alt={user.login}
          className="h-32 w-32 rounded-full border object-cover"
        />

        {/* Info */}
        <div className="flex-1 space-y-4">
          <div>
            <h1 className="text-3xl font-bold">
              {user.name || user.login}
            </h1>

            <a
              href={user.html_url}
              target="_blank"
              className="text-muted-foreground hover:underline"
            >
              @{user.login}
            </a>
          </div>

          {/* Bio */}
          {user.bio && (
            <p className="max-w-2xl text-muted-foreground">
              {user.bio}
            </p>
          )}

          {/* Stats */}
          <div className="flex flex-wrap gap-6 pt-2">
            <div>
              <p className="text-2xl font-bold">
                {user.followers}
              </p>

              <p className="text-sm text-muted-foreground">
                Followers
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold">
                {user.following}
              </p>

              <p className="text-sm text-muted-foreground">
                Following
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold">
                {user.public_repos}
              </p>

              <p className="text-sm text-muted-foreground">
                Repositories
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;