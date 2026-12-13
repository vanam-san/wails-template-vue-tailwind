<script setup lang="ts">
import {
  ArrowRight,
  Check,
  Circle,
  LoaderCircle,
  Terminal,
  Workflow,
} from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Item, ItemContent, ItemGroup, ItemTitle } from '@/components/ui/item'
import { Separator } from '@/components/ui/separator'
import { useGreeting } from '@/composables/useGreeting'
import { greet } from '@/services/greet'

// Supply the Wails-backed call to the composable that owns form state.
const { name, greeting, error, status, submit } = useGreeting(greet)
const stack = ['Wails v3', 'Vue 3', 'TypeScript', 'Tailwind CSS']
const bridgeSteps = [
  { label: 'Vue form', code: false },
  { label: 'Generated Wails binding', code: false },
  { label: 'GreetService.Greet', code: true },
]
const statusLabels = {
  idle: 'Awaiting first call',
  pending: 'Calling Go',
  success: 'Go call succeeded',
  error: 'Request needs attention',
}
</script>

<template>
  <main class="mx-auto max-w-6xl px-5 pb-12 pt-11 sm:px-9 sm:pt-15">
    <div class="mb-9">
      <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">
        Wails + Vue Starter
      </h1>
      <p
        class="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
      >
        Call a Go service directly from this desktop window.
      </p>
      <ul aria-label="Technology stack" class="mt-5 flex flex-wrap gap-2">
        <li v-for="technology in stack" :key="technology">
          <Badge variant="outline" class="bg-card px-2.5 py-1">{{
            technology
          }}</Badge>
        </li>
      </ul>
    </div>

    <div
      class="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"
    >
      <Card class="gap-5">
        <CardHeader>
          <div
            class="mb-2 grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground"
          >
            <Terminal :size="19" aria-hidden="true" />
          </div>
          <CardTitle>Try the Go service</CardTitle>
          <CardDescription
            >Send a name to the backend and inspect its
            response.</CardDescription
          >
        </CardHeader>

        <CardContent>
          <!-- Keep the webview on this page when the form is submitted. -->
          <form class="space-y-4" @submit.prevent="submit">
            <Field :data-invalid="!!error || undefined">
              <FieldLabel for="name">Your name</FieldLabel>
              <Input
                id="name"
                v-model="name"
                class="h-11"
                name="name"
                autocomplete="given-name"
                placeholder="e.g. Ada"
                :disabled="status === 'pending'"
                :aria-invalid="!!error"
                :aria-describedby="error ? 'greet-error' : undefined"
              />
              <FieldError v-if="error" id="greet-error">
                {{ error }}
              </FieldError>
            </Field>
            <Button type="submit" :disabled="status === 'pending'">
              <LoaderCircle
                v-if="status === 'pending'"
                class="motion-safe:animate-spin"
                aria-hidden="true"
              />
              {{ status === 'pending' ? 'Greeting…' : 'Greet from Go' }}
              <ArrowRight v-if="status !== 'pending'" aria-hidden="true" />
            </Button>
          </form>

          <Item variant="muted" class="mt-6 px-4 py-3.5">
            <ItemContent>
              <h2 class="text-xs font-semibold text-muted-foreground">
                Go response
              </h2>
              <p
                role="status"
                class="wrap-anywhere font-mono text-sm leading-relaxed"
              >
                {{ greeting || 'No response yet.' }}
              </p>
            </ItemContent>
          </Item>
        </CardContent>
      </Card>

      <Card class="gap-5">
        <CardHeader>
          <div
            class="mb-2 grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground"
          >
            <Workflow :size="19" aria-hidden="true" />
          </div>
          <CardTitle>Service bridge</CardTitle>
          <CardDescription>How your request reaches Go.</CardDescription>
        </CardHeader>
        <CardContent>
          <ItemGroup aria-label="Request path" class="gap-2">
            <Item
              v-for="step in bridgeSteps"
              :key="step.label"
              variant="outline"
              role="listitem"
            >
              <ItemContent>
                <ItemTitle :class="{ 'font-mono font-normal': step.code }">
                  {{ step.label }}
                </ItemTitle>
              </ItemContent>
            </Item>
          </ItemGroup>
          <Separator class="mt-5" />
          <div class="mt-4 flex items-center justify-between gap-3 text-sm">
            <span class="text-muted-foreground">Status</span>
            <span
              role="status"
              class="inline-flex items-center gap-2 font-medium"
            >
              <Check
                v-if="status === 'success'"
                :size="15"
                class="text-primary"
                aria-hidden="true"
              />
              <Circle
                v-else
                :size="9"
                class="text-muted-foreground"
                aria-hidden="true"
              />
              {{ statusLabels[status] }}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  </main>
</template>
