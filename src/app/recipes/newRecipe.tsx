import { View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, Alert, Linking } from "react-native";
import { useContext, useEffect, useState } from "react";
import { useLocalSearchParams, router } from "expo-router";
import { RecipesContext } from "@/contexts/RecipesContext";
import { commonStyles } from "@/styles/commonStyles";
import { Backbutton } from "@/components/Buttons/BackButton";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as ImagePicker from "expo-image-picker";
import { uploadRecipeImage } from "@/services/imageService";
import { Image } from "react-native";
import { supabase } from "@/lib/supabase";
import { RECIPE_CATEGORIES } from "@/constants/categories";
import { Divider } from "@/components/Divider";
import { updateRecipe } from "@/services/recipeService";

interface NewRecipeIngredient {
    id: string;
    name: string;
    amount: number;
    unit: string;
}

export default function NewRecipe() {
  const { error, refreshRecipes, recipes } = useContext(RecipesContext);
  
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [cookingTime, setCookingTime] = useState("");
  const [servings, setServings] = useState("");
  const [category, setCategory] = useState("");
  const [showCategories, setShowCategories] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const [validationError, setValidationError] = useState("");
  const [ingredientError, setIngredientError] = useState("");
  const [stepError, setStepError] = useState("");

  const [ingredients, setIngredients] = useState<NewRecipeIngredient[]>([]);
  const [ingredientName, setIngredientName] = useState("");
  const [ingredientAmount, setIngredientAmount] = useState("");
  const [ingredientUnit, setIngredientUnit] = useState("");

  const [steps, setSteps] = useState<string[]>([]);
  const [stepInput, setStepInput] = useState("");

  const [cameraPermission, requestCameraPermission] =
    ImagePicker.useCameraPermissions();

  const { id } = useLocalSearchParams<{ id: string }>();

  const isEditing = !!id;
  const recipe = recipes.find(item => item.id === Number(id));

  useEffect(() => {
    if (!isEditing || !recipe) return;

    setName(recipe.name);
    setDescription(recipe.description);
    setCookingTime(String(recipe.cookingTime));
    setServings(String(recipe.servings));
    setCategory(recipe.category);
    setImage(recipe.image);

    setIngredients(
        recipe.ingredients.map(ingredient => ({
        id: String(ingredient.id),
        name: ingredient.name,
        amount: ingredient.amount,
        unit: ingredient.unit,
        }))
    );

    setSteps(recipe.steps);
    }, [isEditing, recipe]);

  const addIngredient = () => {
    const newIngredient:NewRecipeIngredient = 
    {
      id: Date.now().toString() + ingredientName,
      name: ingredientName,
      amount: parseFloat(ingredientAmount),
      unit: ingredientUnit
    }
    setIngredientError("");
    if(!Number.isFinite(newIngredient.amount) || newIngredient.amount <= 0){
      setIngredientError("Ingredient amount must be greater than 0.");
      return;
    }
    else if(!newIngredient.name){
      setIngredientError("No ingredient name provided");
      return;
    }
    else if(!newIngredient.unit){
      setIngredientError("No ingredient unit provided");
      return;
    }
    else
    {
      setIngredients(current => [...current, newIngredient]);

      setIngredientName("");
      setIngredientAmount("");
      setIngredientUnit("");
    }
  }
  const addStep = () => {
    setStepError("");
    if(stepInput.trim()){
      setSteps(current => [...current, stepInput.trim()]);
      setStepInput("");
    }
    else{
      setStepError("No cookingstep provided");
      return;
    }

  }
  const removeStep= (step: string) => {
    setSteps(current =>
          current.filter(ingredient =>
              ingredient !== step
          )
      );
  }
  const removeIngredient = (ingredientToRemove: NewRecipeIngredient) => {
      setIngredients(current =>
          current.filter(ingredient =>
              ingredient !== ingredientToRemove
          )
      );
  };
  const removeImage = () => {
      setImage(null);
  };
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
    });

    if (!result.canceled) {
        setImage(result.assets[0].uri);
    }
  };
  const takeNewPicture = async () => {

    let currentPermission = cameraPermission;

    if (!currentPermission?.granted) {
      if (!currentPermission || currentPermission.canAskAgain) {
        currentPermission = await requestCameraPermission();
      }
    }
    if (!currentPermission?.granted) {
      Alert.alert(
        'Camera permission required',
        'Enable camera access in Settings to take a photo.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        aspect: [4, 3],
        quality: 0.8,
    });
  if (!result.canceled) {
        setImage(result.assets[0].uri);
  }
  };

  
const handleSubmit = async () => {
    setValidationError("");
    setStepError("");
    setIngredientError("");
    if (!name.trim()) {
        setValidationError("Please enter a recipe name.");
        return;
    }
    if (!description.trim()) {
        setValidationError("Please enter a recipe description.");
        return;
    }
    if (!cookingTime.trim() || !Number.isFinite(Number(cookingTime)) || Number(cookingTime) <= 0) {
        setValidationError("Please enter a valid cooking time.");
        return;
    }
    if (!servings.trim() || !Number.isFinite(Number(servings)) || Number(servings) <= 0) {
        setValidationError("Please enter a valid amount of servings.");
        return;
    }
    if (!category.trim()) {
        setValidationError("Please enter a category.");
        return;
    }
    if (!image) {
        setValidationError("Please provide an image.");
        return;
    }
    if (ingredients.length < 1) {
        setIngredientError("Not enough ingredients to validate recipe.");
        return;
    }
    if (steps.length < 1) {
        setStepError("Not enough cooking steps to validate recipe.");
        return;
    }
    let uploadedImage: Awaited<ReturnType<typeof uploadRecipeImage>> | null = null;

    try {
        let imageUrl = image;
        if (!isEditing || !image.startsWith("http")) {
            uploadedImage = await uploadRecipeImage(image);
            imageUrl = uploadedImage.publicUrl;
        }
        if (isEditing) {
            if (!recipe) {
                throw new Error("Recipe could not be found.");
            }
            await updateRecipe(
                recipe.id,
                name.trim(),
                description.trim(),
                Number(cookingTime),
                Number(servings),
                category.trim(),
                imageUrl,
                ingredients.map(ingredient => ({
                    name: ingredient.name,
                    amount: ingredient.amount,
                    unit: ingredient.unit,
                })),
                steps
            );
            if (uploadedImage && recipe.image) {
                const oldImagePath = recipe.image.split("/recipe-images/")[1];

                if (oldImagePath) {
                    const { error: storageError } = await supabase.storage
                        .from("recipe-images")
                        .remove([oldImagePath]);

                    if (storageError) {
                        console.error("Could not remove old image:", storageError);
                    }
                }
            }
        } else {
            const { error } = await supabase.rpc("create_recipe", {
                p_name: name.trim(),
                p_description: description.trim(),
                p_cooking_time: Number(cookingTime),
                p_servings: Number(servings),
                p_category: category.trim(),
                p_image_url: imageUrl,
                p_ingredients: ingredients,
                p_steps: steps,
            });

            if (error) throw error;
        }

        await refreshRecipes();
        router.back();

    } catch (error) {
        if (uploadedImage) {
            const { error: storageError } = await supabase.storage
                .from("recipe-images")
                .remove([uploadedImage.filePath]);

            if (storageError) {
                console.error("Could not remove uploaded image:", storageError);
            }
        }

        console.error("Error saving recipe:", error);
        setValidationError("Something went wrong while saving the recipe.");
    }
  };



  if(error)
  {
    return <Text style={commonStyles.text}>Error loading recipes: {error}</Text>;
  }
  
  return (
    <View style={commonStyles.screen}>
      <Backbutton/>
      {validationError !== "" && (
          <Text style={commonStyles.errorText}>
              {validationError}
          </Text>
      )}
      {stepError !== "" && (
          <Text style={commonStyles.errorText}>
              {stepError}
          </Text>
      )}
      {ingredientError !== "" && (
          <Text style={commonStyles.errorText}>
              {ingredientError}
          </Text>
      )}
      <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}>
        <ScrollView
          style={{ marginTop: 75 }}
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled">
          <Text style={commonStyles.heading}>Add a new recipe</Text>

          <Divider/>
          
          <Text style={commonStyles.sectionTitle}>Recipe information</Text>
          <Text style={commonStyles.text}>Name of the recipe</Text>
          <TextInput style={commonStyles.input}
              value={name}
              placeholder="Enter the recipe name"
              onChangeText={setName}
            />

          <Text style={commonStyles.text}>Description</Text>
          <TextInput style={commonStyles.input}
              value={description}
              placeholder="Enter the recipe description"
              onChangeText={setDescription}
            />
          <View style={commonStyles.row}>
            <View style={{flex: 3}}>
              <Text style={commonStyles.text}>Cookingtime (in minutes)</Text>
              <TextInput style={commonStyles.input}
                value={cookingTime}
                placeholder="Enter the cooking time"
                onChangeText={setCookingTime}
                inputMode="numeric"
              />
            </View>

            <View style={{flex: 1}}>
              <Text style={commonStyles.text}>Servings</Text>
              <TextInput style={commonStyles.input}
                value={servings}
                placeholder="Enter the amount of servings"
                onChangeText={setServings}
                inputMode="numeric"
              />
            </View>
          </View>
          <Text style={commonStyles.text}>Category</Text>
          <Pressable
              style={commonStyles.categoryDropdown}
              onPress={() => setShowCategories(!showCategories)}
          >
              <Text style={commonStyles.text}>
                  {category || "Select a category"}
              </Text>

              <Text style={commonStyles.text}>
                  {showCategories ? "▲" : "▼"}
              </Text>
          </Pressable>

          {showCategories && (
              <View style={commonStyles.categoryList}>
                  {RECIPE_CATEGORIES.map(item => (
                      <Pressable
                          key={item}
                          style={commonStyles.categoryOption}
                          onPress={() => {
                              setCategory(item);
                              setShowCategories(false);
                          }}
                      >
                          <Text
                              style={[
                                  commonStyles.text,
                                  category === item && commonStyles.selectedCategoryText
                              ]}
                          >
                              {item}
                          </Text>
                      </Pressable>
                  ))}
              </View>
          )}

          <Divider/>

          <Text style={commonStyles.sectionTitle}>Recipe image</Text>
          <View style={commonStyles.row}>
            <Pressable
              style={commonStyles.imageButton}
              onPress={pickImage}>
              <Text style={commonStyles.buttonText}>
                  Choose image
              </Text>
            </Pressable>
            
            <Pressable
                style={commonStyles.imageButton}
                onPress={takeNewPicture}>
                <Text style={commonStyles.buttonText}>
                    Make a picture
                </Text>
            </Pressable>
          </View>
          
          {image && (
              <>
              <Image
                  source={{ uri: image }}
                  style={{
                      width: "100%",
                      height: 200,
                      borderRadius: 12,
                      marginTop: 15,
                  }}
              />

              <Pressable
              style={commonStyles.removeImageButton}
              onPress={removeImage}>
              <Text style={commonStyles.buttonText}>
                  Remove image
              </Text>
          </Pressable>
              </>
          )}

          <Divider/>

          <Text style={commonStyles.sectionTitle}>Ingredients</Text>
          <View style={commonStyles.row}>
            
            <View style={{flex:1}}>
              <Text style={commonStyles.text}>Name</Text>
              <TextInput style={commonStyles.input}
                value={ingredientName}
                placeholder="Name"
                onChangeText={setIngredientName}
              />
            </View>
            <View style={{flex:1}}>
              <Text style={commonStyles.text}>Amount</Text>
              <TextInput style={commonStyles.input}
                value={ingredientAmount}
                inputMode="numeric"
                placeholder="Amount"
                onChangeText={setIngredientAmount}
              />
            </View>
            <View style={{flex:1}}>
              <Text style={commonStyles.text}>Unit</Text>
              <TextInput style={commonStyles.input}
              value={ingredientUnit}
              placeholder="Unit eg: g,tbsp,ml"
              onChangeText={setIngredientUnit}
              />
            </View>
          
          </View>
          <Pressable style={[commonStyles.button,{marginTop: 20}]}
            onPress={addIngredient}>
            <Text style={commonStyles.buttonText}>Add Ingredient</Text>
          </Pressable>

          <Divider/>

          <Text style={commonStyles.sectionTitle}>CookingSteps</Text>
          <Text style={commonStyles.text}>Step</Text>
              <TextInput style={commonStyles.input}
              value={stepInput}
              placeholder="CookingStep"
              onChangeText={setStepInput}
              />
          <Pressable style={[commonStyles.button,{marginTop: 20}]}
            onPress={addStep}>
            <Text style={commonStyles.buttonText}>Add Step</Text>
          </Pressable>

          <Divider/>

          <Text style={commonStyles.sectionTitle}>Added Ingredients:</Text>
          {ingredients.map((ingredient) =>
              <View style={commonStyles.row}
              key={ingredient.id}>
                <Text style={commonStyles.text}>
                    {ingredient.name + " " 
                  + ingredient.amount + " " 
                  + ingredient.unit}
                </Text> 
                <Pressable onPress={() => removeIngredient(ingredient)}>
                  <Ionicons name="backspace-outline" size={25}/>
                </Pressable>
              </View>)}

          <Divider/>

          <Text style={commonStyles.sectionTitle}>Added Steps:</Text>
          {steps.map((step, index) =>
              <View style={commonStyles.row} key={index + step}>
                <Text style={commonStyles.text}>
                    {index + 1 + ": " + step}
                </Text> 
                <Pressable onPress={() => removeStep(step)}>
                  <Ionicons name="backspace-outline" size={25}/>
                </Pressable>
              </View>)}

          <Divider/>

          <Pressable style={[commonStyles.button,{marginTop: 20}]}
            onPress={handleSubmit}>
            <Text style={commonStyles.buttonText}>Submit</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}