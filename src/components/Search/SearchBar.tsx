import { TextInput } from "react-native";
import { commonStyles } from "@/styles/commonStyles";

interface SearchBarProps {
  search: string;
  onSearchChange: (text: string) => void;
}

export const SearchBar = ({ search, onSearchChange }: SearchBarProps) => {
  return (
    <TextInput
      style={commonStyles.input}
      placeholder="Zoek recepten..."
      value={search}
      onChangeText={onSearchChange}
    />
  );
};