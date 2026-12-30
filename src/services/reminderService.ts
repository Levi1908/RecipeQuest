import { supabase } from "@/lib/supabase";
import { cancelCookingReminder } from "@/services/notifcationService";
import {
    getReminderNotification,
    removeReminderNotification
} from "@/services/reminderStorageService";

export interface Reminder {
    id: number;
    user_id: string;
    recipe_id: number;
    reminder_at: string;
    created_at: string;
}

export const createReminder = async (
    userId: string,
    recipeId: number,
    reminderDate: Date
) => {
    const { data, error } = await supabase
        .from("reminders")
        .insert({
            user_id: userId,
            recipe_id: recipeId,
            reminder_at: reminderDate.toISOString(),
        })
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data as Reminder;
};

export const getReminders = async (userId: string) => {
    const { data, error } = await supabase
        .from("reminders")
        .select("*")
        .eq("user_id", userId)
        .order("reminder_at", { ascending: true });

    if (error) {
        throw error;
    }

    return data as Reminder[];
};

export const deleteReminder = async (reminderId: number) => {
    const { error } = await supabase
        .from("reminders")
        .delete()
        .eq("id", reminderId);

    if (error) {
        throw error;
    }
};

export const deleteReminderWithNotification = async (
    userId: string,
    reminderId: number
) => {
    const notificationId = await getReminderNotification(
        userId,
        reminderId
    );

    if (notificationId) {
        await cancelCookingReminder(notificationId);
    }

    await deleteReminder(reminderId);

    await removeReminderNotification(userId, reminderId);
};
