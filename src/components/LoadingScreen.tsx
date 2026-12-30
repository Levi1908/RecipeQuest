import { commonStyles } from "@/styles/commonStyles"
import { ActivityIndicator, Text, View } from "react-native"

export const LoadingScreen = () =>{
    return(
        <View style={[commonStyles.screen, commonStyles.centered]}>
          <View style={commonStyles.row}>
            <ActivityIndicator size="large" />
            <Text>Loading...</Text>
          </View>
        </View>
    );
}
