<script setup lang="ts">
import { Bell, Check, SlidersHorizontal } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from '@/components/ui/field'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
} from '@/components/ui/item'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'

const deliveryOptions = [
  { value: 'immediate', label: 'Immediately' },
  { value: 'daily', label: 'Daily digest' },
  { value: 'weekly', label: 'Weekly digest' },
]

// These values drive the preview in memory. Confirm only updates the status message.
const delivery = ref('daily')
const notifications = ref(true)
const includeSummary = ref(false)
const saved = ref(false)

const deliveryLabel = computed(
  () =>
    deliveryOptions.find((option) => option.value === delivery.value)?.label ??
    '',
)

function reset() {
  delivery.value = 'daily'
  notifications.value = true
  includeSummary.value = false
  saved.value = false
}
</script>

<template>
  <main class="mx-auto max-w-6xl px-5 pb-9 pt-8 sm:px-9 sm:pt-11">
    <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">
      Components
    </h1>
    <p class="mb-7 mt-2 text-sm text-muted-foreground">
      Try local shadcn-vue controls in a sample preferences panel.
    </p>

    <div
      class="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"
    >
      <Card class="gap-5">
        <CardHeader>
          <div
            class="mb-2 grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground"
          >
            <SlidersHorizontal :size="19" aria-hidden="true" />
          </div>
          <CardTitle>Notification preferences</CardTitle>
          <CardDescription
            >Changes update the example preview as you make
            them.</CardDescription
          >
        </CardHeader>

        <CardContent class="space-y-5">
          <Field orientation="horizontal" class="justify-between gap-4">
            <FieldContent>
              <FieldLabel for="notifications">Enable notifications</FieldLabel>
              <FieldDescription id="notifications-hint">
                Show a notification in the preview.
              </FieldDescription>
            </FieldContent>
            <Switch
              id="notifications"
              v-model="notifications"
              aria-describedby="notifications-hint"
              @update:model-value="saved = false"
            />
          </Field>

          <Separator />

          <Field :data-disabled="!notifications || undefined">
            <FieldLabel for="delivery">Delivery schedule</FieldLabel>
            <Select
              v-model="delivery"
              :disabled="!notifications"
              @update:model-value="saved = false"
            >
              <SelectTrigger id="delivery" class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem
                  v-for="option in deliveryOptions"
                  :key="option.value"
                  :value="option.value"
                >
                  {{ option.label }}
                </SelectItem>
              </SelectContent>
            </Select>
          </Field>

          <Field
            orientation="horizontal"
            class="gap-2.5"
            :data-disabled="!notifications || undefined"
          >
            <Checkbox
              id="include-summary"
              v-model="includeSummary"
              :disabled="!notifications"
              @update:model-value="saved = false"
            />
            <FieldLabel for="include-summary"
              >Include a short summary</FieldLabel
            >
          </Field>

          <Separator />

          <div class="flex flex-wrap items-center gap-2">
            <!-- as-child lets the existing button handle dialog trigger behavior. -->
            <Dialog>
              <DialogTrigger as-child>
                <Button type="button">Review preferences</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm preferences</DialogTitle>
                  <DialogDescription>
                    {{
                      notifications
                        ? `Notifications are enabled. Delivery is set to ${deliveryLabel.toLowerCase()}.`
                        : 'Notifications are disabled.'
                    }}
                  </DialogDescription>
                </DialogHeader>
                <p
                  v-if="notifications && includeSummary"
                  class="text-sm text-muted-foreground"
                >
                  Each notification includes a short summary.
                </p>
                <DialogFooter>
                  <DialogClose as-child>
                    <Button type="button" variant="outline">Cancel</Button>
                  </DialogClose>
                  <DialogClose as-child>
                    <Button type="button" @click="saved = true">Confirm</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button type="button" variant="ghost" @click="reset">Reset</Button>
            <span
              v-if="saved"
              role="status"
              class="inline-flex items-center gap-1.5 text-sm text-primary"
            >
              <Check :size="15" aria-hidden="true" />
              Confirmed
            </span>
          </div>
        </CardContent>
      </Card>

      <Card class="gap-5">
        <CardHeader>
          <div
            class="mb-2 grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground"
          >
            <Bell :size="18" aria-hidden="true" />
          </div>
          <CardTitle>Preview</CardTitle>
          <CardDescription>Example notification</CardDescription>
        </CardHeader>
        <CardContent aria-live="polite">
          <Item v-if="notifications" variant="outline" class="bg-muted p-4">
            <ItemHeader class="flex-wrap">
              <ItemTitle class="font-semibold">Project activity</ItemTitle>
              <Badge variant="outline">{{ deliveryLabel }}</Badge>
            </ItemHeader>
            <ItemContent v-if="includeSummary">
              <ItemDescription>
                A short summary of changes appears here.
              </ItemDescription>
            </ItemContent>
          </Item>
          <Item v-else variant="outline" class="bg-muted p-4">
            <ItemContent>
              <ItemDescription>Notifications are off.</ItemDescription>
            </ItemContent>
          </Item>
        </CardContent>
      </Card>
    </div>
  </main>
</template>
