import { useMemo, useState } from "react";

export function useSearchWithDebounce(items, searchField = "name") {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSearchTerm, setSelectedSearchTerm] = useState("");

  const suggestions = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (normalizedSearch.length < 2 || searchTerm === selectedSearchTerm) {
      return [];
    }

    return items.filter((item) =>
      item[searchField].toLowerCase().includes(normalizedSearch),
    );
  }, [items, searchField, searchTerm, selectedSearchTerm]);

  const handleSearchTermChange = (value) => {
    setSelectedSearchTerm("");
    setSearchTerm(value);
  };

  const selectItem = (item) => {
    const nextSearchTerm = item[searchField];
    setSelectedSearchTerm(nextSearchTerm);
    setSearchTerm(nextSearchTerm);
    return item;
  };

  const reset = () => {
    setSelectedSearchTerm("");
    setSearchTerm("");
  };

  return { searchTerm, setSearchTerm: handleSearchTermChange, suggestions, isSearching: false, selectItem, reset };
}
