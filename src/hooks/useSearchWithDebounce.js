import { useEffect, useRef, useState } from "react";

export function useSearchWithDebounce(items, searchField = "name", delay = 500) {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const isManualSelectionRef = useRef(false);

  useEffect(() => {
    if (isManualSelectionRef.current) {
      isManualSelectionRef.current = false;
      return;
    }

    if (searchTerm.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    setIsSearching(true);

    const timer = setTimeout(() => {
      const filtered = items.filter((item) =>
        item[searchField].toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setSuggestions(filtered);
      setIsSearching(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [searchTerm, items, searchField, delay]);

  const selectItem = (item) => {
    isManualSelectionRef.current = true;
    setSearchTerm(item[searchField]);
    setSuggestions([]);
    return item;
  };

  const reset = () => {
    setSearchTerm("");
    setSuggestions([]);
  };

  return { searchTerm, setSearchTerm, suggestions, isSearching, selectItem, reset };
}
