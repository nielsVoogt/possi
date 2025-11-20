import { Search, XIcon } from "lucide-react";

import { TextInput } from "@mantine/core";

interface SearchFieldProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  placeholder: string;
  disabled?: boolean;
}

const SearchField = ({
  searchTerm,
  setSearchTerm,
  placeholder,
  disabled,
}: SearchFieldProps) => {
  return (
    <TextInput
      onChange={(e) => setSearchTerm(e.target.value)}
      leftSection={<Search size={15} />}
      placeholder={placeholder}
      disabled={disabled || false}
      className="flex-1 max-w-xs min-w-0"
      value={searchTerm}
      rightSection={
        <>
          {searchTerm.length !== 0 && (
            <XIcon size={15} onClick={() => setSearchTerm("")} />
          )}
        </>
      }
    />
  );
};

export default SearchField;
