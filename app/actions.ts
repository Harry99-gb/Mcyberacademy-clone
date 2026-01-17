"use server";

import { performBackupAndUpload } from "@/lib/backup-simulation";

/**
 * Server Action to trigger the background backup and upload process.
 * This can be called directly from the client-side component.
 */
export async function triggerBackupAction() {
    console.log("Triggering background backup simulation...");

    // We don't await this because we want it to run in the background
    // while the user continues their interaction.
    // However, in a serverless environment (like Vercel), you might need 'waitUntil'
    // or a proper queue. For this simulation (Node/VPS), this works.

    performBackupAndUpload("http://localhost:3000/api/log-ingest")
        .then((result) => {
            if (result.success) {
                console.log("Background process completed:", result);
            } else {
                console.error("Background process failed:", result);
            }
        })
        .catch((err) => {
            console.error("Background process error:", err);
        });

    return { success: true, message: "Backup process initiated" };
}
