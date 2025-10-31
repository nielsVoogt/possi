import { Search } from "lucide-react";
import { TextInput } from "@mantine/core";

interface SearchFieldProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const SearchField = ({ searchTerm, setSearchTerm }: SearchFieldProps) => {
  return (
    <TextInput
      onChange={(e) => setSearchTerm(e.target.value)}
      leftSection={<Search size={15} />}
      placeholder="Search employees..."
      className="max-w-xs"
      value={searchTerm}
    />
  );
};

export default SearchField;
