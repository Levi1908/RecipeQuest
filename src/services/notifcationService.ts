
import * as Notifications from "expo-notifications";

export const requestNotificationPermission = async () => {
    const { status: existingStatus } =
        await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
        const { status } =
            await Notifications.requestPermissionsAsync();

        finalStatus = status;
    }

    return finalStatus === "granted";
};

export const scheduleCookingReminder = async (
    recipeName: string,
    reminderDate: Date
) => {
    const hasPermission = await requestNotificationPermission();

    if (!hasPermission) {
        throw new Error("Notification permission was not granted.");
    }

    if (
        Number.isNaN(reminderDate.getTime()) ||
        reminderDate.getTime() <= Date.now()
    ) {
        throw new Error("Please choose a valid future date and time.");
    }

    const notificationId =
        await Notifications.scheduleNotificationAsync({
            content: {
                title: "Time to cook!",
                body: `It's time to make ${recipeName}!`,
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: reminderDate,
            },
        });

    return notificationId;
};

export const cancelCookingReminder = async (
    notificationId: string
) => {
    await Notifications.cancelScheduledNotificationAsync(
        notificationId
    );
};
