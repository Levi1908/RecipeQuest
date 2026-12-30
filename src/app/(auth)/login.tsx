import { useContext, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { Link } from "expo-router";
import { useLocalSearchParams } from "expo-router";
import { commonStyles } from "@/styles/commonStyles";
import { AuthContext } from "@/contexts/AuthContext";
import { Divider } from "@/components/Divider";

const Login = () => {
    const { signIn } = useContext(AuthContext);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const { message } = useLocalSearchParams<{ message?: string }>();

    const onSignIn = async () => {
        setBusy(true);
        setError(null);

        try {
            setError(await signIn(email, password));
        } finally {
            setBusy(false);
        }
    };

    return (
        <View style={commonStyles.screen}>
            {message && (
                <Text style={commonStyles.confirmationText}>{message}</Text>
            )}
            <View style={commonStyles.card}>
                <Text style={commonStyles.heading}>Welcome back!</Text>
                <Text style={commonStyles.text}>Email:</Text>
                <TextInput
                    style={commonStyles.input}
                    placeholder="E-mailadres"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />

                <Text style={commonStyles.text}>Password:</Text>
                <TextInput
                    style={commonStyles.input}
                    placeholder="Wachtwoord"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
                <Divider/>
                <Pressable
                    style={commonStyles.button}
                    onPress={onSignIn}
                    disabled={busy}
                >
                    <Text style={commonStyles.buttonText}>
                        {busy ? "Logging in..." : "Login"}
                    </Text>
                </Pressable>

                <Link href="/(auth)/signup" asChild>
                    <Pressable>
                        <Text style={commonStyles.text}>
                            Don't have an account? Register
                        </Text>
                    </Pressable>
                </Link>
            </View>

            {error && <Text style={commonStyles.errorText}>{error}</Text>}
        </View>
    );
};

export default Login;
