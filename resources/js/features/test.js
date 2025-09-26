/**
 * Test script for bit.rules.js
 */

import { parseBittings, formatBittings, createMetricMetaBitting } from './bit.rules.js';

// Test inputs
const testInputs = [
  "example-bits_array has-revenue-in_theArray",
  "some-spending-data-here",
  "no-matching-terms-here",
  "spent-on-advertising"
];

// Run tests
console.log("=== Testing bit.rules.js ===\n");

for (const input of testInputs) {
  console.log(`Input: "${input}"`);
  console.log(`Parsed bittings: ${JSON.stringify(parseBittings(input))}`);
  console.log(`Bits array: ${formatBittings(input)}`);
  console.log(`Metric meta bitting: ${createMetricMetaBitting(input)}`);
  console.log();
}

console.log("=== Tests complete ===");