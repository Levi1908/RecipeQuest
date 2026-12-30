import { commonStyles } from "@/styles/commonStyles";
import { CookingStepsProps } from "@/types/types";
import { Text, FlatList, Pressable, View } from "react-native";
import * as Speech from "expo-speech";
import { useEffect } from "react";
import { Divider } from "./Divider";

export const CookingSteps = ({ recipeSteps }: CookingStepsProps) => 
{
    useEffect(() => {
        return () => {
            Speech.stop();
        };
    }, []);
    const speakStep = (step: string) => {
        console.log("Speaking");
        Speech.stop();

        Speech.speak(step, {
            rate: 0.9,
        });
    };
    const stopSpeech = () => {
        Speech.stop();
    };
    return(
        <View>
            {recipeSteps.map((step, index) => (
                <View key={index}>
                    <>
                    <Text style={commonStyles.text}>
                        {(index + 1) + ". " + step}
                    </Text>
                    <Pressable onPress={() => speakStep(step)}>
                        <Text>🔊 Listen</Text>
                    </Pressable>
                    <Pressable onPress={stopSpeech}>
                        <Text>Stop speaking</Text>
                    </Pressable>
                </>
                </View>
            ))}
            <Divider/>
        </View>
        
    );
}