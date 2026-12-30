import { Colors } from "@/constants/theme";
import { commonStyles } from "@/styles/commonStyles";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Text, View } from "react-native";

interface SuccessMessageProps {
  message: string | null;
}

export const SuccessMessage = ({ message }: SuccessMessageProps) => {
  if (!message) return null;

  return (
    <View style={commonStyles.successContainer}>
      <Ionicons
        name="checkmark-circle-outline"
        size={20}
        color={Colors.success}
      />
      <Text style={commonStyles.successText}>{message}</Text>
    </View>
  );
};
