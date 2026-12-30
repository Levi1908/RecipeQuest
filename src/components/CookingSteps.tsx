import { commonStyles } from "@/styles/commonStyles";
import { CookingStepsProps } from "@/types/types";
import * as Speech from "expo-speech";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { Divider } from "./Divider";

export const CookingSteps = ({ recipeSteps }: CookingStepsProps) => {
  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  const speakStep = (step: string) => {
    Speech.stop();

    Speech.speak(step, {
      rate: 0.9,
    });
  };

  return (
    <View style={commonStyles.cookingSteps}>
      {recipeSteps.map((step, index) => (
        <View key={index} style={commonStyles.cookingStep}>
          <View style={commonStyles.stepNumber}>
            <Text style={commonStyles.stepNumberText}>{index + 1}</Text>
          </View>
          <View style={commonStyles.stepContent}>
            <Text style={commonStyles.stepText}>{step}</Text>
            <Pressable
              style={commonStyles.listenButton}
              onPress={() => speakStep(step)}
              accessibilityRole="button"
              accessibilityLabel={`Listen to step ${index + 1}`}
            >
              <Text style={commonStyles.listenButtonText}>🔊 Listen</Text>
            </Pressable>
          </View>
        </View>
      ))}
      <Divider />
    </View>
  );
};
