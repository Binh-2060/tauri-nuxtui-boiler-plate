<script lang="ts" setup>
import { z } from "zod";
import type { FormSubmitEvent } from "@nuxt/ui";
import rules from "@/consts/rules";
import { command, inTauri } from "@/core/tauri";

const { catchError } = useDialog();

const schema = z.object({ name: rules.VALIDATE.pipe(rules.MAX_LENGTH(50)) });
type Schema = z.output<typeof schema>;

const form = reactive<Partial<Schema>>({ name: "" });
const greeting = ref("");
const isLoading = ref(false);
const isDesktop = inTauri();

async function onSubmit(event: FormSubmitEvent<Schema>) {
  isLoading.value = true;
  const result = await catchError(() =>
    command<string>("greet", { name: event.data.name }),
  );
  isLoading.value = false;
  if (result) greeting.value = result;
}
</script>

<template>
  <UCard class="w-full max-w-md">
    <template #header>
      <div class="flex items-center justify-between gap-2">
        <h1 class="text-lg font-semibold text-highlighted">Tauri + Nuxt UI</h1>
        <UBadge
          :color="isDesktop ? 'success' : 'warning'"
          variant="subtle"
          :label="isDesktop ? 'Desktop' : 'Browser'"
        />
      </div>
    </template>

    <UForm :schema="schema" :state="form" class="space-y-4" @submit="onSubmit">
      <UFormField label="Your name" name="name">
        <UInput v-model="form.name" placeholder="Enter a name..." class="w-full" />
      </UFormField>

      <UButton type="submit" icon="i-lucide-send" :loading="isLoading" block>
        Greet from Rust
      </UButton>
    </UForm>

    <template v-if="greeting" #footer>
      <p class="text-success">{{ greeting }}</p>
    </template>
  </UCard>
</template>
