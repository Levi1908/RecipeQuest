// Shared buttons, cards, inputs, screen layours
import { StyleSheet } from "react-native";
import { Colors, FontSizes, Radius, Spacing } from "../constants/theme";
export const commonStyles = StyleSheet.create({
  // Screen layout
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.md,
    paddingTop: Spacing.xxl,
    paddingBottom: 0, // So the content isn't hidden behind the nav
  },
  footer: {
    backgroundColor: Colors.background,
    height: 100,
  },

  // Headings
  heading: {
    fontSize: FontSizes.heading,
    fontWeight: "bold",
    color: Colors.primary,
    marginBottom: Spacing.md,
  },

  sectionTitle: {
    fontSize: FontSizes.large,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: Spacing.sm,
  },

  // Cards
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.large,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  // ImageCards
  imageCard: {
    aspectRatio: 1.4,
    width: "100%",
    borderRadius: Radius.large,
  },

  // Buttons
  button: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderRadius: Radius.medium,
    alignItems: "center",
    justifyContent: "center",
  },
  imageButton: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    marginRight: Spacing.sm,
    borderRadius: Radius.medium,
    alignItems: "center",
    justifyContent: "center",
    width: "35%",
  },
  removeImageButton: {
    backgroundColor: Colors.danger,
    padding: Spacing.md,
    margin: Spacing.lg,
    borderRadius: Radius.medium,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: Colors.surface,
    fontSize: FontSizes.medium,
    fontWeight: "600",
  },

  secondaryButton: {
    backgroundColor: Colors.primaryLight,
    padding: Spacing.md,
    borderRadius: Radius.medium,
    alignItems: "center",
    marginBottom: Spacing.md,
  },

  secondaryButtonText: {
    color: Colors.primary,
    fontSize: FontSizes.medium,
    fontWeight: "600",
  },

  backButton: {
    position: "absolute",
    top: 20,
    left: 25,
    backgroundColor: Colors.surface,
    borderRadius: Radius.round,
  },
  newRecipeBackButton: {
    position: "absolute",
    top: 3,
    left: 0,
    backgroundColor: Colors.surface,
    borderRadius: Radius.round,
  },
  deleteRecipeButton: {
    backgroundColor: Colors.background,
    borderColor: Colors.danger,
  },

  checkItemButton: {
    position: "absolute",
    bottom: 0,
    left: 0,
  },
  selectionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.medium,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    minHeight: 65,
  },
  disabledButton: {
    opacity: 0.6,
  },

  // Text inputs
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.medium,
    padding: Spacing.md,
    fontSize: FontSizes.regular,
    color: Colors.text,
  },

  // General text
  text: {
    fontSize: FontSizes.regular,
    color: Colors.text,
  },

  secondaryText: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
  },
  errorText: {
    flex: 1,
    fontSize: FontSizes.small,
    color: Colors.danger,
    fontWeight: "500",
    lineHeight: 20,
  },
  confirmationText: {
    fontSize: FontSizes.regular,
    color: Colors.success,
  },

  shoppingListText: {
    fontSize: FontSizes.medium,
    fontWeight: "600",
    color: Colors.text,
  },

  // Layout helpers
  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: Spacing.md,
    marginTop: Spacing.md,
  },
  reminderContainer: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.large,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  reminderTitle: {
    fontSize: FontSizes.medium,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: Spacing.xs,
  },

  reminderDescription: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },

  reminderOption: {
    backgroundColor: Colors.background,
    borderRadius: Radius.medium,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },

  reminderOptionText: {
    fontSize: FontSizes.regular,
    color: Colors.text,
  },

  reminderButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.medium,
    padding: Spacing.md,
    alignItems: "center",
    marginTop: Spacing.sm,
  },

  reminderButtonText: {
    color: Colors.surface,
    fontSize: FontSizes.medium,
    fontWeight: "600",
  },
  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },

  filterOption: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.round,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },

  filterOptionSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  filterOptionText: {
    color: Colors.text,
    fontSize: FontSizes.regular,
  },

  filterOptionTextSelected: {
    color: Colors.surface,
  },
  filterButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: Radius.medium,
    marginBottom: Spacing.md,
    marginTop: Spacing.md,
  },

  filterButtonText: {
    color: Colors.surface,
    fontSize: FontSizes.regular,
    fontWeight: "600",
  },

  filterPanel: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.medium,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },

  categoryDropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.small,
    padding: Spacing.md,
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },

  categoryList: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.small,
    marginBottom: Spacing.md,
  },

  categoryOption: {
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  selectedCategoryText: {
    color: Colors.primary,
    fontWeight: "700",
  },

  clearFiltersText: {
    color: Colors.danger,
    fontSize: FontSizes.regular,
    marginTop: Spacing.sm,
  },
  cookingTimeContainer: {
    marginTop: Spacing.md,
  },

  cookingTimeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cookingTimeValue: {
    color: Colors.primary,
    fontWeight: "600",
    fontSize: FontSizes.regular,
  },

  slider: {
    width: "100%",
    height: 40,
  },

  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  profileTabs: {
    flexDirection: "row",
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.medium,
    padding: Spacing.xs,
    marginBottom: Spacing.lg,
  },

  profileTab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.small,
  },

  profileTabActive: {
    backgroundColor: Colors.primary,
  },

  profileTabText: {
    color: Colors.text,
    fontSize: FontSizes.small,
    fontWeight: "600",
    textAlign: "center",
  },

  profileTabTextActive: {
    color: Colors.surface,
  },

  profileCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.large,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  profileAvatar: {
    width: 64,
    height: 64,
    borderRadius: Radius.round,
    backgroundColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },

  profileAvatarText: {
    fontSize: 30,
  },

  profileDisplayName: {
    fontSize: FontSizes.large,
    fontWeight: "600",
    color: Colors.text,
  },

  ingredientList: {
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },

  ingredientItem: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.medium,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  ingredientInfo: {
    flex: 1,
    gap: Spacing.xs,
    marginRight: Spacing.sm,
  },

  ingredientName: {
    fontSize: FontSizes.medium,
    fontWeight: "600",
    color: Colors.text,
  },
  shoppingListButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    backgroundColor: Colors.primaryLight,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.round,
  },

  shoppingListButtonAdded: {
    backgroundColor: Colors.primary,
  },

  shoppingListButtonText: {
    fontSize: FontSizes.small,
    fontWeight: "600",
    color: Colors.primary,
  },

  shoppingListButtonTextAdded: {
    color: Colors.surface,
  },
  cookingSteps: {
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },

  cookingStep: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: Colors.surface,
    borderRadius: Radius.medium,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    gap: Spacing.md,
  },

  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: Radius.round,
    backgroundColor: Colors.accentLight,
    alignItems: "center",
    justifyContent: "center",
  },

  stepNumberText: {
    fontSize: FontSizes.medium,
    fontWeight: "700",
    color: Colors.accent,
  },

  stepContent: {
    flex: 1,
    gap: Spacing.md,
  },

  stepText: {
    fontSize: FontSizes.regular,
    color: Colors.text,
    lineHeight: 22,
  },

  listenButton: {
    alignSelf: "flex-start",
    backgroundColor: Colors.primaryLight,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.round,
  },

  listenButtonText: {
    fontSize: FontSizes.small,
    fontWeight: "600",
    color: Colors.primary,
  },
  shoppingList: {
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },

  shoppingListItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: Radius.medium,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    gap: Spacing.sm,
  },

  shoppingListInfo: {
    flex: 1,
    gap: Spacing.xs,
  },

  shoppingListAmount: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
  },

  shoppingListTextChecked: {
    textDecorationLine: "line-through",
    color: Colors.textSecondary,
  },
  checkIngredientButton: {
    width: 26,
    height: 26,
    borderRadius: Radius.round,
    borderWidth: 2,
    borderColor: Colors.primary,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  checkIngredientButtonChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  recipeAuthor: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FCEBE9",
    borderWidth: 1,
    borderColor: "#EBC5C1",
    borderRadius: Radius.medium,
    padding: Spacing.md,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  successContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F2E9",
    borderWidth: 1,
    borderColor: "#C5DDC8",
    borderRadius: Radius.medium,
    padding: Spacing.md,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },

  successText: {
    flex: 1,
    fontSize: FontSizes.small,
    color: Colors.success,
    fontWeight: "500",
    lineHeight: 20,
  },
});
