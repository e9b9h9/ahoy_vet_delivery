/**
 * Utility functions for handling bit inputs
 */

/**
 * Process input text for preview display
 * @param {string} input - The input text
 * @returns {string} - Formatted text for preview
 */
export function formatBitPreview(input) {
  // Currently just returns the input as-is
  // You can add formatting logic here later as needed
  return input;
}

/**
 * Parse bit patterns from input text
 * @param {string} input - The input text
 * @returns {Array} - Array of parsed bit patterns
 */
export function parseBitPatterns(input) {
  // Basic parsing logic, can be expanded later
  return input.split('\n').filter(line => line.trim().length > 0);
}