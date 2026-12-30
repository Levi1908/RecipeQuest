
import { useContext, useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { AuthContext } from "@/contexts/AuthContext";
import { commonStyles } from "@/styles/commonStyles";
import {
    RecipeComment,
    getRecipeComments,
    addRecipeComment,
    deleteRecipeComment,
} from "@/services/recipeCommentService";

interface RecipeCommentsProps {
    recipeId: number;
}

export const RecipeComments = ({ recipeId }: RecipeCommentsProps) => {
    const { session } = useContext(AuthContext);

    const [comments, setComments] = useState<RecipeComment[]>([]);
    const [commentInput, setCommentInput] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const userId = session?.user.id;

    const loadComments = async () => {
        try {
            setError("");
            const data = await getRecipeComments(recipeId);
            setComments(data);
        } catch (error) {
            console.error("Could not load comments:", error);
            setError("Could not load comments.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadComments();
    }, [recipeId]);

    const handleAddComment = async () => {
        if (!userId || !commentInput.trim()) return;

        setIsSubmitting(true);
        setError("");

        try {
            const authorName =
                session.user.user_metadata.display_name ||
                session.user.user_metadata.username ||
                "User";

            await addRecipeComment(
                recipeId,
                userId,
                authorName,
                commentInput
            );

            setCommentInput("");
            await loadComments();
        } catch (error) {
            console.error("Could not add comment:", error);
            setError("Could not add your comment.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteComment = (commentId: number) => {
        if (!userId) return;

        Alert.alert(
            "Delete comment",
            "Are you sure you want to delete this comment?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteRecipeComment(commentId, userId);
                            await loadComments();
                        } catch (error) {
                            console.error("Could not delete comment:", error);
                            setError("Could not delete the comment.");
                        }
                    },
                },
            ]
        );
    };

    return (
        <View>
            <Text style={commonStyles.sectionTitle}>
                Comments ({comments.length})
            </Text>
            <TextInput
                style={commonStyles.input}
                placeholder="Write a comment..."
                value={commentInput}
                onChangeText={setCommentInput}
                multiline
                maxLength={1000}
            />
            <Pressable
                style={[
                    commonStyles.button,
                    (!commentInput.trim() || isSubmitting) && { opacity: 0.5 },
                ]}
                disabled={!commentInput.trim() || isSubmitting}
                onPress={handleAddComment}
            >
                <Text style={commonStyles.buttonText}>
                    {isSubmitting ? "Posting..." : "Post comment"}
                </Text>
            </Pressable>

            {error ? (
                <Text style={commonStyles.text}>{error}</Text>
            ) : null}

            {isLoading ? (
                <Text style={commonStyles.text}>Loading comments...</Text>
            ) : comments.length === 0 ? (
                <Text style={commonStyles.text}>
                    No comments yet. Be the first to comment!
                </Text>
            ) : (
                comments.map(comment => (
                    <View key={comment.id} style={commonStyles.card}>
                        <View style={commonStyles.row}>
                            <Text style={commonStyles.sectionTitle}>
                                {comment.author_name}
                            </Text>
                            {comment.user_id === userId && (
                                <Pressable
                                    onPress={() => handleDeleteComment(comment.id)}
                                >
                                    <Text style={commonStyles.secondaryButtonText}>
                                        Delete
                                    </Text>
                                </Pressable>
                            )}
                        </View>
                        <Text style={commonStyles.text}>
                            {comment.content}
                        </Text>
                        <Text style={commonStyles.secondaryText}>
                            {new Date(comment.created_at).toLocaleDateString()}
                        </Text>
                    </View>
                ))
            )}
        </View>
    );
};
