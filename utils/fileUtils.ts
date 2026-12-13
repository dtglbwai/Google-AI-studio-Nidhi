/**
 * @file Contains utility functions for file handling.
 * This module centralizes file-related operations to promote reusability and
 * maintain a clean separation of concerns.
 * ISO/IEC 25010: Maintainability, Reusability.
 */

/**
 * Converts a File object into a Base64 encoded string and an object URL for previews.
 * This is an asynchronous operation that returns a Promise.
 *
 * @param file The File object to convert.
 * @returns A promise that resolves with an object containing the Base64 string and an optional preview URL.
 * @throws An error if the file cannot be read.
 */
export const fileToBase64 = (file: File): Promise<{ base64: string; previewUrl?: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // The result includes a data URI prefix (e.g., "data:image/png;base64,").
      // We only need the Base64 part.
      const base64String = result.split(',')[1];
      if (base64String) {
        let previewUrl: string | undefined;
        if (file.type.startsWith('image/')) {
            // This creates a temporary URL for the image preview
            previewUrl = URL.createObjectURL(file);
        }
        resolve({ base64: base64String, previewUrl });
      } else {
        reject(new Error("Failed to extract Base64 string from file."));
      }
    };
    reader.onerror = (error) => {
      reject(new Error(`Failed to read file: ${error}`));
    };
    reader.readAsDataURL(file);
  });
};