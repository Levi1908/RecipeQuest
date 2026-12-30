
import { useContext, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { Link } from "expo-router";
import { useRouter } from "expo-router";
import { commonStyles } from "@/styles/commonStyles";
import { AuthContext } from "@/contexts/AuthContext";
import { Divider } from "@/components/Divider";

const Signup = () => {
    const router = useRouter();

    const { signUp } = useContext(AuthContext);

    const [displayName, setDisplayName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const onSignUp = async () => {
  setBusy(true);

  const result = await signUp(email, password, username, displayName);

  setBusy(false);

  if (result) {
    setError(result);
    return;
  }

  router.replace({
    pathname: "/(auth)/login",
    params: {
      message: "Registration successful! Check your email to confirm your account before logging in.",
    },
  });
};

    return (
        <View style={commonStyles.screen}>
            <View style={commonStyles.card}>
                <Text style={commonStyles.heading}>Join RecipeQuest!</Text>

                <Text style={commonStyles.text}>Display name:</Text>
                <TextInput
                    style={commonStyles.input}
                    placeholder="Your name"
                    value={displayName}
                    onChangeText={setDisplayName}
                />

                <Text style={commonStyles.text}>Username:</Text>
                <TextInput
                    style={commonStyles.input}
                    placeholder="Choose a username"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                />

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
                    placeholder="At least 6 characters"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
                <Divider/>
                <Pressable
                    style={commonStyles.button}
                    onPress={onSignUp}
                    disabled={busy}
                >
                    <Text style={commonStyles.buttonText}>
                        {busy ? "Creating account..." : "Register"}
                    </Text>
                </Pressable>

                <Link href="/(auth)/login" asChild>
                    <Pressable>
                        <Text style={commonStyles.text}>
                            Already have an account? Login
                        </Text>
                    </Pressable>
                </Link>
            </View>

            {error && <Text style={commonStyles.errorText}>{error}</Text>}
        </View>
    );
};

export default Signup;
