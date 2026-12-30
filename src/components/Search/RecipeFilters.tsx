import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { commonStyles } from "@/styles/commonStyles";
import Slider from "@react-native-community/slider";
import { Colors } from "@/constants/theme";

interface RecipeFiltersProps {
  categories: string[];
  selectedCategory: string | null;
  maxCookingTime: number;
  onCookingTimeChange: (time: number) => void;
  onCategoryChange: (category: string | null) => void;
  onClearFilters: () => void;
}

export const RecipeFilters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  maxCookingTime,
  onCookingTimeChange,
  onClearFilters,
}: RecipeFiltersProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const [showCategories, setShowCategories] = useState(false);

  const hasActiveFilters = selectedCategory !== null || maxCookingTime < 120;

  return (
    <View>
      <Pressable
        style={commonStyles.filterButton}
        onPress={() => {
          setShowFilters(!showFilters);
          setShowCategories(false);
        }}
      >
        <Text style={commonStyles.filterButtonText}>
          Filters {hasActiveFilters ? "(1)" : ""}
        </Text>
        <Text style={commonStyles.filterButtonText}>
          {showFilters ? "▲" : "▼"}
        </Text>
      </Pressable>

      {showFilters && (
        <View style={commonStyles.filterPanel}>
          <Text style={commonStyles.text}>Category</Text>

          <Pressable
            style={commonStyles.categoryDropdown}
            onPress={() => setShowCategories(!showCategories)}
          >
            <Text style={commonStyles.text}>
              {selectedCategory ?? "All categories"}
            </Text>
            <Text style={commonStyles.text}>
              {showCategories ? "▲" : "▼"}
            </Text>
          </Pressable>
          <View style={commonStyles.cookingTimeContainer}>
              <View style={commonStyles.cookingTimeHeader}>
                <Text style={commonStyles.text}>Maximum cooking time</Text>
                <Text style={commonStyles.cookingTimeValue}>
                  {maxCookingTime} min
                </Text>
              </View>

              <Slider
                style={commonStyles.slider}
                minimumValue={5}
                maximumValue={120}
                step={5}
                value={maxCookingTime}
                onValueChange={onCookingTimeChange}
                minimumTrackTintColor={Colors.primary}
                maximumTrackTintColor={Colors.border}
                thumbTintColor={Colors.primary}
              />

              <View style={commonStyles.sliderLabels}>
                <Text style={commonStyles.secondaryText}>5 min</Text>
                <Text style={commonStyles.secondaryText}>120 min</Text>
              </View>
            </View>

          {showCategories && (
            <View style={commonStyles.categoryList}>
              <Pressable
                style={commonStyles.categoryOption}
                onPress={() => {
                  onCategoryChange(null);
                  setShowCategories(false);
                }}
              >
                <Text style={commonStyles.text}>All categories</Text>
              </Pressable>

              {categories.map(category => (
                <Pressable
                  key={category}
                  style={commonStyles.categoryOption}
                  onPress={() => {
                    onCategoryChange(category);
                    setShowCategories(false);
                  }}
                >
                  <Text
                    style={[
                      commonStyles.text,
                      selectedCategory === category &&
                        commonStyles.selectedCategoryText,
                    ]}
                  >
                    {category}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}

          {hasActiveFilters && (
            <Pressable
              onPress={() => {
                onClearFilters();
                setShowCategories(false);
              }}
            >
              <Text style={commonStyles.clearFiltersText}>
                Clear filters
              </Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
};