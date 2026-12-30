import { AuthContext } from "@/contexts/AuthContext";
import { commonStyles } from "@/styles/commonStyles"
import { useContext } from "react";
import { Pressable, Text } from "react-native"

export const LogoutButton = () =>{
      const { signOut } = useContext(AuthContext);

    return(
    <Pressable style={commonStyles.button}
        onPress={() => signOut()}>
        <Text style={commonStyles.buttonText}>Logout</Text>
    </Pressable>
    );
}