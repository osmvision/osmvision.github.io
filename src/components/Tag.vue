<script setup lang="ts">
import { computed } from "vue";
import { tagLabels, type TagVariant } from "./tagVariants";

const props = defineProps<{
  variant: TagVariant;
}>();

const classes = computed(() => ["tag", `tag-variant-${props.variant}`]);
</script>

<template>
  <div :class="classes">
    <p class="tag-copy">{{ tagLabels[props.variant] }}</p>
  </div>
</template>

<style scoped lang="scss">
.tag {
  border-radius: var(--radius-md);
  padding: calc(var(--space-xxs) - var(--stroke-md)) calc(var(--space-sm  ) - var(--stroke-md));
  border: var(--stroke-md) solid transparent;

  &-copy {
    font-size: var(--font-size-xs);
    font-weight: 700;
  }

  &-variant {
    &-three {
      background-color: #ed9c55;
      color: #492708;
    }

    &-react {
      background-color: #61dafb;
      color: #0f2e36;
    }

    &-websockets {
      background-color: #2674a4;
      color: white;
    }

    &-redis {
      background-color: #ce4036;
      color: white;
    }

    &-html {
      color: var(--color-text-400);
      border-color: var(--color-grayscale-400);
    }

    &-css {
      color: var(--color-text-400);
      border-color: var(--color-grayscale-400);
    }

    &-javascript {
      background-color: #ffdf4f;
      color: #362d03;
    }

    &-node {
      background-color: #237d23;
      color: white;
    }

    &-next {
      background-color: white;
      color: black;
    }

    &-kubernetes {
      background-color: #326ce5;
      color: white;
    }

    &-postgresql {
      background-color: #2f6c92;
      color: white;
    }

    &-ogl {
      background-color: #0e5495;
      color: white;
    }

    &-glsl {
      background-color: #95630e;
      color: white;
    }

    &-python {
      background-color: #3776ab;
      color: white;
    }

    &-ml {
      background-color: #ee6c4d;
      color: #2b0f06;
    }

    &-nlp {
      background-color: #6f42c1;
      color: white;
    }

    &-llm {
      background-color: #10a37f;
      color: white;
    }

    &-rag {
      background-color: #0d9488;
      color: white;
    }

    &-dsp {
      background-color: #8b5cf6;
      color: white;
    }

    &-cpp {
      background-color: #00599c;
      color: white;
    }

    &-arduino {
      background-color: #00979d;
      color: white;
    }

    &-raspberrypi {
      background-color: #c51a4a;
      color: white;
    }

    &-linux {
      background-color: #1d1d1f;
      color: white;
    }

    &-sqlserver {
      background-color: #a4151b;
      color: white;
    }

    &-mysql {
      background-color: #00758f;
      color: white;
    }

    &-php {
      background-color: #6c78af;
      color: white;
    }

    &-rust {
      background-color: #a03a0b;
      color: white;
    }

    &-wasm {
      background-color: #5b45c9;
      color: white;
    }

    &-data {
      background-color: #1f6f54;
      color: white;
    }

    &-uml {
      background-color: #4a5568;
      color: white;
    }
  }
}
</style>
