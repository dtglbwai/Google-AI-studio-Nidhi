
// FIX: Import React to resolve namespace errors for React.DragEvent.
import React, { useState, useCallback } from 'react';

interface FileDropOptions {
  onFilesDrop: (files: File[]) => void;
}

/**
 * A custom hook to manage file drag-and-drop functionality.
 * It provides the dragging state and the necessary event handlers.
 * @param onFilesDrop - A callback function to be executed with the array of dropped files.
 * @returns An object with the `isDragging` state and `dropHandlers` to be spread on the target element.
 */
export const useFileDrop = ({ onFilesDrop }: FileDropOptions) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Check if files are being dragged
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    // This is necessary to allow dropping
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      onFilesDrop(Array.from(files));
      // Clear the data transfer buffer
      e.dataTransfer.clearData();
    }
  }, [onFilesDrop]);

  return {
    isDragging,
    dropHandlers: {
      onDragEnter: handleDragEnter,
      onDragLeave: handleDragLeave,
      onDragOver: handleDragOver,
      onDrop: handleDrop,
    },
  };
};
