
import AsyncStorage from "@react-native-async-storage/async-storage";

interface ReminderNotification {
    [reminderId: string]: string;
}

const getStorageKey = (userId: string) =>
    `@recipequest/reminderNotifications:${userId}`;

// Save the connection between a reminder and its notification
export const saveReminderNotification = async (
    userId: string,
    reminderId: number,
    notificationId: string
) => {
    const key = getStorageKey(userId);

    const storedData = await AsyncStorage.getItem(key);

    const reminders: ReminderNotification = storedData
        ? JSON.parse(storedData)
        : {};

    reminders[reminderId] = notificationId;

    await AsyncStorage.setItem(key, JSON.stringify(reminders));
};

// Retrieve the notification ID for a reminder
export const getReminderNotification = async (
    userId: string,
    reminderId: number
) => {
    const key = getStorageKey(userId);

    const storedData = await AsyncStorage.getItem(key);

    if (!storedData) {
        return null;
    }

    const reminders: ReminderNotification = JSON.parse(storedData);

    return reminders[reminderId] ?? null;
};

// Remove the connection after deleting a reminder
export const removeReminderNotification = async (
    userId: string,
    reminderId: number
) => {
    const key = getStorageKey(userId);

    const storedData = await AsyncStorage.getItem(key);

    if (!storedData) {
        return;
    }

    const reminders: ReminderNotification = JSON.parse(storedData);

    delete reminders[reminderId];

    await AsyncStorage.setItem(key, JSON.stringify(reminders));
};