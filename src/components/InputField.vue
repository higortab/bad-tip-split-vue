<template>
  <input class="input" :placeholder="placeholder" v-model="model" />
</template>

<script setup>

const model = defineModel()
defineProps({
  placeholder: String
})

</script>

<style>
.input {
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  width: 100%;
}
</style>