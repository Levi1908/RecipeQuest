import { Colors } from "@/constants/theme";
import { commonStyles } from "@/styles/commonStyles";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Text, View } from "react-native";

interface ErrorMessageProps {
  message: string | null;
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
  if (!message) return null;

  return (
    <View style={commonStyles.errorContainer}>
      <Ionicons name="alert-circle-outline" size={20} color={Colors.danger} />
      <Text style={commonStyles.errorText}>{message}</Text>
    </View>
  );
};
