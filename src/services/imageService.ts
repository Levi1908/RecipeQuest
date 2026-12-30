import { UploadedImage } from "@/types/types";
import { supabase } from "@/lib/supabase";

export const uploadRecipeImage = async (imageUri: string): Promise<UploadedImage> => {
    const response = await fetch(imageUri); // local URI from ImagePicker camera/library
    const arrayBuffer = await response.arrayBuffer(); // actual image data

    // Keep the rest of your existing function unchanged.
    const extension = imageUri.split(".").pop()?.split("?")[0] || "jpg"; // get extension

    
    const fileName = `${Date.now()}.${extension}`; // unique file name

    const { data: { user }, error: userError } =
    await supabase.auth.getUser();

    if (userError || !user) {
        throw new Error("You must be logged in to upload an image.");
    }

    const filePath = `${user.id}/${fileName}`;
    const contentType = extension.toLowerCase() === "png"
        ? "image/png"
        : extension.toLowerCase() === "webp"
            ? "image/webp"
            : "image/jpeg";
    const { error } = await supabase.storage
    .from("recipe-images")
    .upload(filePath, arrayBuffer, {
        contentType,
        upsert: false,
    });
    if (error) {
        throw error;
    }

    const { data } = supabase.storage // public url
        .from("recipe-images")
        .getPublicUrl(filePath);

    return {
    publicUrl: data.publicUrl,
    filePath: filePath
    };
};
