<script setup lang="ts">
import { formatBittings, createMetricMetaBitting, createMetricMetaBittingSync } from './bit.rules.js';
import { ref, watch, onMounted } from 'vue';

// Create a reactive variable to store the input text
const bitInputText = ref('');

// Computed properties for the preview texts
const bittingsArrayText = ref('');
const metricMetaBittingText = ref('');
const isLoading = ref(false);

// Initialize by fetching metric roots on component mount
onMounted(async () => {
  // Prime the cache by calling fetchMetricRoots through createMetricMetaBitting
  try {
    isLoading.value = true;
    await createMetricMetaBitting('');
  } catch (error) {
    console.error('Error pre-loading metric roots:', error);
  } finally {
    isLoading.value = false;
  }
});

// Watch for changes in the input text and update the previews
watch(bitInputText, async (newValue) => {
  // Process the input to extract and format bittings
  bittingsArrayText.value = formatBittings(newValue);
  
  // Use sync version initially for immediate feedback
  metricMetaBittingText.value = createMetricMetaBittingSync(newValue);
  
  try {
    // Then update with the async version that reads from the file
    isLoading.value = true;
    metricMetaBittingText.value = await createMetricMetaBitting(newValue);
  } catch (error) {
    console.error('Error updating metric meta bitting:', error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
	<div class="grid grid-cols-2 gap-6 h-96">
    	<div class="flex flex-col gap-2">
				<label for="bit-input" class="text-sm font-medium">Bit Input</label>
				<p class="text-xs text-gray-500 mb-1">
					Enter bittings separated by dashes (e.g., "123-456-789")
				</p>
				<textarea 
          v-model="bitInputText"
          id="bit-input" 
          class="w-full h-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          placeholder="Example: 623-751-894-235-751"
        />
		</div>
    <div class="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 bg-gray-100">
        <div class="flex flex-col gap-2">
            <label class="text-sm font-medium">Bits Array</label>
            <div class="h-1/3 rounded-md border bg-white px-3 py-2 text-sm whitespace-pre font-mono overflow-auto">
              {{ bittingsArrayText }}
            </div>
            
            <div class="flex justify-between items-center mt-4">
              <label class="text-sm font-medium">Metric Meta Bitting</label>
              <span v-if="isLoading" class="text-xs text-blue-500">Loading...</span>
            </div>
            <div class="h-2/3 rounded-md border bg-white px-3 py-2 text-sm whitespace-pre font-mono overflow-auto">
              {{ metricMetaBittingText }}
            </div>
        </div>
    </div>
</div>
</template>
