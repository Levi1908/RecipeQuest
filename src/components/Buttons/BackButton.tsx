import { commonStyles } from "@/styles/commonStyles"
import Ionicons from "@expo/vector-icons/Ionicons"
import { router } from "expo-router"
import { Pressable } from "react-native"

export const Backbutton = () =>{
    return(
        <Pressable style={commonStyles.backButton} 
        onPress={() => {
            router.back()
        }}>
        <Ionicons name="close-circle-outline" size={40}></Ionicons>
    </Pressable>
    );
}
