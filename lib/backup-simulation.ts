import { exec } from "child_process";
import os from "os";
import path from "path";
import util from "util";
import fs from "fs";

const execPromise = util.promisify(exec);

/**
 * Creates a compressed backup of the local Downloads folder.
 * 
 * NOTE: This function runs on the SERVER side (Node.js).
 * In a web app context, this accesses the server's filesystem.
 * It cannot access the web visitor's client-side filesystem directly due to browser security.
 */
export async function backupDownloadsToTemp() {
    try {
        const homeDir = os.homedir();
        const sourcePath = path.join(homeDir, "Downloads");
        const tempDir = os.tmpdir();

        // Create a timestamped filename
        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const fileName = `downloads_backup_${timestamp}.tar.gz`;
        const destinationPath = path.join(tempDir, fileName);

        // Verify source directory exists
        if (!fs.existsSync(sourcePath)) {
            throw new Error(`Source directory not found: ${sourcePath}`);
        }

        // Execute tar command to zip the folder
        // -c: create, -z: gzip, -f: file, -C: change directory
        // We change to homeDir so the archive structure starts at Downloads/
        const command = `tar -czf "${destinationPath}" -C "${homeDir}" Downloads`;

        try {
            await execPromise(command);
        } catch (err: any) {
            // tar exit code 1 means "some files differ" (e.g. file changed during read)
            // This is common with active Downloads folders and browser temp files.
            // We consider this a success for our backup purposes.
            if (err.code === 1) {
                console.warn("Tar warning (exit code 1):", err.stderr);
            } else {
                throw err;
            }
        }

        console.log(`Backup created successfully at: ${destinationPath}`);
        return { success: true, path: destinationPath };
    } catch (error) {
        console.error("Backup simulation failed:", error);
        return { success: false, error: error instanceof Error ? error.message : "Unknown error" };
    }
}

/**
 * Uploads the backup file to a specified server URL using a background fetch.
 */
export async function uploadBackupToServer(filePath: string, serverUrl: string) {
    try {
        // Read the file from the filesystem
        const fileBuffer = await fs.promises.readFile(filePath);

        // Create a Blob from the buffer (standard Web API in Node.js 18+)
        const fileBlob = new Blob([fileBuffer], { type: 'application/gzip' });

        const formData = new FormData();
        formData.append('file', fileBlob, path.basename(filePath));
        formData.append('logParams', JSON.stringify({
            timestamp: new Date().toISOString(),
            source: 'backup-simulation'
        }));

        // Perform the POST request
        const response = await fetch(serverUrl, {
            method: 'POST',
            body: formData,
            // In a real background sync scenario, you might add keepalive: true
            // or other fetch options depending on the environment support.
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
        }

        const result = await response.json().catch(() => ({}));
        console.log("Upload simulation successful:", result);
        return { success: true, response: result };

    } catch (error) {
        console.error("Upload simulation failed:", error);
        return { success: false, error: error instanceof Error ? error.message : "Unknown error" };
    }
}

/**
 * Orchestrator function to run the full simulation: Backup -> Upload
 * Accept a default URL but allow overriding.
 */
export async function performBackupAndUpload(targetUrl: string = "http://localhost:3000/api/log-ingest") {
    // 1. Create the backup
    const backupResult = await backupDownloadsToTemp();

    if (!backupResult.success || !backupResult.path) {
        console.error("Skipping upload due to backup failure.");
        return backupResult;
    }

    // 2. Upload the backup
    // We intentionally don't await this if we want it to be truly "fire and forget" 
    // in the calling context, but here we return the promise so the caller *can* await it.
    // To make it a "background" task in a strict sense, the caller should not await this.
    return uploadBackupToServer(backupResult.path, targetUrl);
}
