/**
 * Rules for processing bit patterns
 */

/**
 * Parse a string to extract bittings between '-' characters
 * @param {string} input - The input string containing bittings
 * @returns {string[]} - Array of extracted bittings
 */
export function parseBittings(input) {
  // Return empty array for empty input
  if (!input || input.trim() === '') {
    return [];
  }
  
  // Split by '-' and filter out empty entries
  const parts = input.split('-').map(part => part.trim()).filter(part => part !== '');
  
  return parts;
}

/**
 * Format bittings for display as an array
 * @param {string} input - The input string containing bittings
 * @returns {string} - Formatted display of bittings as an array
 */
export function formatBittings(input) {
  const bittings = parseBittings(input);
  
  if (bittings.length === 0) {
    return 'No bittings found';
  }
  
  // Format as an array representation
  return `${bittings.map(bitting => `"${bitting}"`).join(',')}`;
}

/**
 * Parse the quickRef.txt format to extract metric roots and their terms
 * @param {string} content - The content of quickRef.txt
 * @returns {Array} - Array of objects with root and terms properties
 */
function parseQuickRefContent(content) {
  const metricRoots = [];
  const lines = content.split('\n');
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    if (!trimmedLine || trimmedLine.startsWith('#')) continue;
    
    // Parse lines in the format: metric_root: "root" [term1, term2, term3]
    const match = trimmedLine.match(/metric_root:\s*"([^"]+)"\s*\[(.*)\]/);
    if (match) {
      const root = match[1].trim();
      const terms = match[2].split(',').map(term => term.trim());
      metricRoots.push({ root, terms });
    }
  }
  
  return metricRoots;
}

// Cache for the parsed metric roots
let metricRootsCache = null;

/**
 * Get metric references from quickRef.txt
 * @returns {Promise<Array>} - Promise resolving to array of objects with root and terms properties
 */
async function fetchMetricFeilds() {
  const metricFeilds = [
    { metric_root: "spend", terms: ["spending", "spend", "spent"] },
    { metric_root: "revenue", terms: ["revenue"] },
		{ frequency: "revenue", terms: ["revenue"] }
  ];
  return metricFeilds;
}

/**
 * Creates a metricMetaBitting object that includes the full input value
 * and detects any metric roots in the bittings
 * @param {string} input - The input string containing bittings
 * @returns {string} - JSON representation of the metricMetaBitting object
 */
export async function createMetric(input) {
  const bittings = parseBittings(input);
  
  if (bittings.length === 0) {
    return '{"metric_bitting": ""}';
  }
  
  const metaObject = {
    metric_bitting: input.trim()
  };
  
  try {
    // Get metric root definitions asynchronously
    const metricRoots = await fetchMetricFeilds();
    
    // Check if any bittings match our metric roots or their terms
    for (const metricRoot of metricRoots) {
      for (const bitting of bittings) {
        // Check if this bitting matches the root or any of its terms
        if (metricRoot.root === bitting || metricRoot.terms.includes(bitting)) {
          // Add the metric_root to the object
          metaObject.metric_root = metricRoot.root;
          // We found a match, no need to check further
          break;
        }
      }
      // If we've already assigned a metric_root, stop checking
      if (metaObject.metric_root) break;
    }
    
    // Return formatted JSON string
    return JSON.stringify(metaObject, null, 2);
  } catch (error) {
    console.error('Error in createMetricMetaBitting:', error);
    return JSON.stringify(metaObject, null, 2);
  }
}

/**
 * Synchronous version of createMetricMetaBitting for backward compatibility
 * This will use cached metric roots if available, otherwise fall back to defaults
 * @param {string} input - The input string containing bittings
 * @returns {string} - JSON representation of the metricMetaBitting object
 */
export function createMetricMetaBittingSync(input) {
  const bittings = parseBittings(input);
  
  if (bittings.length === 0) {
    return '{"metricMetaBitting": ""}';
  }
  
  const metaObject = {
    metricMetaBitting: input.trim()
  };
  
  // Use cached metric roots if available, otherwise use defaults
  const metricRoots = metricRootsCache || [
    { root: "spend", terms: ["spending", "spend", "spent"] },
    { root: "revenue", terms: ["revenue"] }
  ];
  
  // Check if any bittings match our metric roots or their terms
  for (const metricRoot of metricRoots) {
    for (const bitting of bittings) {
      // Check if this bitting matches the root or any of its terms
      if (metricRoot.root === bitting || metricRoot.terms.includes(bitting)) {
        // Add the metric_root to the object
        metaObject.metric_root = metricRoot.root;
        // We found a match, no need to check further
        break;
      }
    }
    // If we've already assigned a metric_root, stop checking
    if (metaObject.metric_root) break;
  }
  
  // Return formatted JSON string
  return JSON.stringify(metaObject, null, 2);
}