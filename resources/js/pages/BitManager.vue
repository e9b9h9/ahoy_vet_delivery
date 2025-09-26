<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/vue3';
import BitContainer from '../features/BitContainer.vue';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Bit Manager',
        href: '/bit-manager',
    },
];
</script>

<template>
    <Head title="Bit Manager" />

    <AppLayout :breadcrumbs="breadcrumbs">
        <div class="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
						<BitContainer />
        </div>
    </AppLayout>
</template>
