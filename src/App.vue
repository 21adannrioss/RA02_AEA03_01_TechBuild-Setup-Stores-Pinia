<script setup>
import { onMounted } from "vue";
import NavBar from "@/components/NavBar.vue";
import ComponentCard from "@/components/ComponentCard.vue";
import { useHardwareStore } from "@/stores/HardwareStore";
import { useBuildStore } from "@/stores/BuildStore";

const magatzemHardware = useHardwareStore();
const magatzemMuntatge = useBuildStore();

// Carrega la llista de components quan es monta el component
onMounted(() => {
  magatzemHardware.loadHardware();
});
</script>

<template>
  <NavBar />

  <main>
    <h2>Components disponibles</h2>
    <ul class="cataleg">
      <ComponentCard
        v-for="component in magatzemHardware.llistaHardware"
        :key="component.name"
        :component="component"
        @add="magatzemMuntatge.addComponent(component)"
      />
    </ul>
  </main>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #121212;
  color: white;
}

main {
  padding: 20px;
  text-align: center;
}

main h2 {
  color: yellow;
}

.cataleg {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  padding: 0;
  list-style: none;
}
</style>