<script setup>
// Es rep l'objecte component del pare
defineProps({
  component: { type: Object, required: true },
});

// Avisa el pare quan es clica el botó
defineEmits(["add"]);
</script>

<template>
  <li class="targeta">
    <img class="imatge" :src="'/img/pc.jpg'" :alt="component.name"/>
    <div class="info">
      <small>{{ component.type }}</small>
      <h3>{{ component.name }}</h3>
      <div class="peu">
        <strong>{{ component.price }} €</strong>
        <button @click="$emit('add')">+ Afegir</button>
      </div>
    </div>
  </li>
</template>

<style scoped>
.targeta {
  width: 200px;
  padding: 15px;
  background-color: #222222;
  border: 2px solid yellow;
  border-radius: 10px;
}

.imatge {
  width: 100%;
  height: 130px;
  object-fit: cover;
  border-radius: 20px;
}

strong {
  display: block;
  margin-bottom: 10px;
  color: yellow;
  font-size: 20px;
}

button {
  width: 100%;
  padding: 8px;
  background-color: yellow;
  color: black;
  border: none;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
}
</style>