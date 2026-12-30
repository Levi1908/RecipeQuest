import { ErrorMessage } from "@/components/ErrorMessage";
import { AuthContext } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { commonStyles } from "@/styles/commonStyles";
import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

export default function EditProfile() {
  const { session } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;
    const loadProfile = async () => {
      if (!session?.user.id) {
        setError("You must be logged in to edit your profile.");
        setIsLoading(false);
        return;
      }
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("username, display_name")
          .eq("id", session.user.id)
          .single();

        if (error) throw error;
        if (isActive) {
          setUsername(data.username ?? "");
          setDisplayName(data.display_name ?? "");
        }
      } catch (error) {
        console.error("Error loading profile:", error);
        if (isActive) {
          setError("Could not load your profile.");
        }
      } finally {
        if (isActive) setIsLoading(false);
      }
    };
    loadProfile();
    return () => {
      isActive = false;
    };
  }, [session?.user.id]);
  const handleSave = async () => {
    if (!session?.user.id) return;
    if (!username.trim() || !displayName.trim()) {
      setError("Please fill in both fields.");
      return;
    }
    setIsSaving(true);
    setError("");
    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          username: username.trim(),
          display_name: displayName.trim(),
        })
        .eq("id", session.user.id);
      if (error) throw error;
      Alert.alert("Profile updated", "Your profile has been updated.");
      router.back();
    } catch (error) {
      console.error("Error updating profile:", error);
      setError("Could not update your profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };
  if (isLoading) {
    return (
      <View style={commonStyles.screen}>
        <Text style={commonStyles.text}>Loading profile...</Text>
      </View>
    );
  }
  return (
    <View style={commonStyles.screen}>
      <Text style={commonStyles.heading}>Edit Profile</Text>

      <Text style={commonStyles.text}>Display name</Text>
      <TextInput
        style={commonStyles.input}
        value={displayName}
        onChangeText={setDisplayName}
        placeholder="Your display name"
        maxLength={50}
      />

      <Text style={commonStyles.text}>Username</Text>
      <TextInput
        style={commonStyles.input}
        value={username}
        onChangeText={setUsername}
        placeholder="Your username"
        autoCapitalize="none"
        maxLength={30}
      />

      <ErrorMessage message={error} />

      <Pressable
        style={[commonStyles.button, isSaving && { opacity: 0.5 }]}
        disabled={isSaving}
        onPress={handleSave}
      >
        <Text style={commonStyles.buttonText}>
          {isSaving ? "Saving..." : "Save changes"}
        </Text>
      </Pressable>

      <Pressable
        style={commonStyles.secondaryButton}
        onPress={() => router.back()}
        disabled={isSaving}
      >
        <Text style={commonStyles.secondaryButtonText}>Cancel</Text>
      </Pressable>
    </View>
  );
}
