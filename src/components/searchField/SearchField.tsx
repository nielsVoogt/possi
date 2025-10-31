import { Search } from "lucide-react";
import { TextInput } from "@mantine/core";

interface SearchFieldProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  placeholder: string;
}

const SearchField = ({
  searchTerm,
  setSearchTerm,
  placeholder,
}: SearchFieldProps) => {
  return (
    <TextInput
      onChange={(e) => setSearchTerm(e.target.value)}
      leftSection={<Search size={15} />}
      placeholder={placeholder}
      className="flex-1 max-w-xs min-w-0"
      value={searchTerm}
    />
  );
};

export default SearchField;
