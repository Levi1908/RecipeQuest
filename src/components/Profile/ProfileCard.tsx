import { AuthContext } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { commonStyles } from "@/styles/commonStyles";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useContext, useState } from "react";
import { Pressable, Text, View } from "react-native";

interface Profile {
  username: string;
  display_name: string;
}

export default function ProfileCard() {
  const { session } = useContext(AuthContext);

  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      const loadProfile = async () => {
        if (!session?.user.id) {
          setIsLoading(false);
          return;
        }
        setIsLoading(true);
        try {
          const { data, error } = await supabase
            .from("profiles")
            .select("username, display_name")
            .eq("id", session.user.id)
            .single();
          if (error) throw error;
          if (isActive) {
            setProfile(data);
          }
        } catch (error) {
          console.error("Error loading profile:", error);
        } finally {
          if (isActive) {
            setIsLoading(false);
          }
        }
      };
      loadProfile();
      return () => {
        isActive = false;
      };
    }, [session?.user.id]),
  );

  return (
    <View style={commonStyles.profileCard}>
      <View style={commonStyles.profileAvatar}>
        <Text style={commonStyles.profileAvatarText}>👤</Text>
      </View>

      <View style={{ flex: 1 }}>
        {isLoading ? (
          <Text style={commonStyles.text}>Loading profile...</Text>
        ) : (
          <>
            <Text style={commonStyles.profileDisplayName}>
              {profile?.display_name || "User"}
            </Text>

            <Text style={commonStyles.secondaryText}>
              @{profile?.username || "username"}
            </Text>
          </>
        )}
      </View>
      <Pressable onPress={() => router.push("/edit-profile")}>
        <Text style={commonStyles.secondaryButtonText}>Edit Profile</Text>
      </Pressable>
    </View>
  );
}
