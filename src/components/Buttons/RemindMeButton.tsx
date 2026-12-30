import { useState, useContext } from "react";
import {
    View,
    Text,
    Pressable,
    Alert,
    ActivityIndicator,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { AuthContext } from "@/contexts/AuthContext";
import { commonStyles } from "@/styles/commonStyles";
import {
    createReminder,
    deleteReminder,
} from "@/services/reminderService";
import {
    scheduleCookingReminder,
    cancelCookingReminder,
} from "@/services/notifcationService";
import { saveReminderNotification } from "@/services/reminderStorageService";

interface RemindMeButtonProps {
    recipeName: string;
    recipeId: number;
}

export function RemindMeButton({
    recipeName,
    recipeId,
}: RemindMeButtonProps) {
    const { session } = useContext(AuthContext);

    const [reminderDate, setReminderDate] = useState(
        new Date(Date.now() + 60 * 60 * 1000)
    );

    const [showPicker, setShowPicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleDateChange = (_event: any, selectedDate?: Date) => {
        setShowPicker(false);

        if (selectedDate) {
            setReminderDate(previous => {
                const updated = new Date(previous);

                updated.setFullYear(
                    selectedDate.getFullYear(),
                    selectedDate.getMonth(),
                    selectedDate.getDate()
                );

                return updated;
            });
        }
    };

    const handleTimeChange = (_event: any, selectedTime?: Date) => {
        setShowTimePicker(false);

        if (selectedTime) {
            setReminderDate(previous => {
                const updated = new Date(previous);

                updated.setHours(
                    selectedTime.getHours(),
                    selectedTime.getMinutes(),
                    0,
                    0
                );

                return updated;
            });
        }
    };

    const handleReminder = async () => {
        if (!session?.user) {
            Alert.alert("Error", "You must be logged in to create a reminder.");
            return;
        }

        let reminderId: number | null = null;
        let notificationId: string | null = null;

        try {
            setIsSaving(true);

            const reminder = await createReminder(
                session.user.id,
                recipeId,
                reminderDate
            );

            reminderId = reminder.id;

            notificationId = await scheduleCookingReminder(
                recipeName,
                reminderDate
            );

            await saveReminderNotification(
                session.user.id,
                reminder.id,
                notificationId
            );

            Alert.alert(
                "Reminder scheduled!",
                `You'll be reminded to cook ${recipeName}.`
            );

        } catch (error) {
            if (notificationId !== null) {
                try {
                    await cancelCookingReminder(notificationId);
                } catch (cancelError) {
                    console.error("Could not cancel notification:", cancelError);
                }
            }

            if (reminderId !== null) {
                try {
                    await deleteReminder(reminderId);
                } catch (deleteError) {
                    console.error("Could not delete reminder:", deleteError);
                }
            }

            Alert.alert(
                "Could not schedule reminder",
                error instanceof Error ? error.message : "Something went wrong."
            );

        } finally {
            setIsSaving(false);
        }
    };

    return (
        <View style={commonStyles.reminderContainer}>
            <Text style={commonStyles.reminderTitle}>
                Remind me to cook
            </Text>

            <Text style={commonStyles.reminderDescription}>
                Choose when you want to make this recipe.
            </Text>

            <Pressable
                style={commonStyles.reminderOption}
                onPress={() => setShowPicker(true)}
                disabled={isSaving}
            >
                <Text style={commonStyles.reminderOptionText}>
                    Date: {reminderDate.toLocaleDateString()}
                </Text>
            </Pressable>

            {showPicker && (
                <DateTimePicker
                    value={reminderDate}
                    mode="date"
                    minimumDate={new Date()}
                    onChange={handleDateChange}
                />
            )}

            <Pressable
                style={commonStyles.reminderOption}
                onPress={() => setShowTimePicker(true)}
                disabled={isSaving}
            >
                <Text style={commonStyles.reminderOptionText}>
                    Time: {reminderDate.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </Text>
            </Pressable>

            {showTimePicker && (
                <DateTimePicker
                    value={reminderDate}
                    mode="time"
                    onChange={handleTimeChange}
                />
            )}

            <Pressable
                style={[
                    commonStyles.reminderButton,
                    isSaving && { opacity: 0.6 },
                ]}
                onPress={handleReminder}
                disabled={isSaving}
            >
                {isSaving ? (
                    <ActivityIndicator color="white" />
                ) : (
                    <Text style={commonStyles.reminderButtonText}>
                        Set reminder
                    </Text>
                )}
            </Pressable>
        </View>
    );
}