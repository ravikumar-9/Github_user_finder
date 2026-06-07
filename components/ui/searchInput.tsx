import { Search } from "lucide-react";
import { Input } from "./input";

const SearchInput = (props: React.ComponentProps<"input">) => {
  return (
    <div className="flex items-center relative">
      <Search className="absolute pl-2 h-7 w-7" />
      <Input className="pl-9 h-10" placeholder="Search users" {...props}/>
    </div>
  );
};

export default SearchInput;
