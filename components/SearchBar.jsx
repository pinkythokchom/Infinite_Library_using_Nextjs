import { Input } from "./ui/input";

const SearchBar = ({ value, onChange }) => {
  return (
    
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search science, history, biology..."
      className="
       font-serif
        max-w-xl
        rounded-xl
        bg-white/80
        backdrop-blur
        border-gray-300
        focus:ring-4
        focus:ring-indigo-300
        transition
      "
    />
  );
};

export default SearchBar;
