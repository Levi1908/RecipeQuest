import { commonStyles } from "@/styles/commonStyles";
import { RecipeCardProps } from "@/types/types";
import { Link } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

export const RecipeCard = ({
  title,
  cookingTime,
  image,
  recipeId,
  authorName,
}: RecipeCardProps) => {
  return (
    <View style={{ position: "relative" }}>
      <Link
        href={{
          pathname: "/recipes/[id]",
          params: { id: recipeId },
        }}
        asChild
      >
        <Pressable>
          <View style={commonStyles.card}>
            <Image source={{ uri: image }} style={commonStyles.imageCard} />
            <Text style={commonStyles.sectionTitle}>{title}</Text>
            <Text style={commonStyles.recipeAuthor}>
              By {authorName || "Unknown author"}
            </Text>
            <Text style={commonStyles.text}>{cookingTime} minutes</Text>
          </View>
        </Pressable>
      </Link>
    </View>
  );
};
