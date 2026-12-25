<script setup>
import { ref } from "vue";
import { useBuildStore } from "@/stores/BuildStore";

const magatzemMuntatge = useBuildStore();

// Controla si el modal està obert o tancat
const obert = ref(false);
</script>

<template>
  <button class="resum" @click="obert = true">
    El meu PC: {{ magatzemMuntatge.components.length }} peces · {{ magatzemMuntatge.totalPrice }} €
  </button>

  <!-- Modal amb .self per tancar només si es clica el fons -->
  <div v-if="obert" class="fons" @click.self="obert = false">
    <div class="modal">
      <div class="capcalera">
        <h2>El teu PC</h2>
        <button class="tancar" @click="obert = false">X</button>
      </div>

      <p v-if="magatzemMuntatge.components.length === 0">
        El muntatge està buit.
      </p>

      <div v-else>
        <!-- Un bloc per cada tipus de component -->
        <div v-for="(grup, tipus) in magatzemMuntatge.groupedByType" :key="tipus">
          <h3>{{ tipus }}</h3>
          <ul>
            <li v-for="(component, index) in grup" :key="index">
              <span>{{ component.name }}</span>
              <span>
                {{ component.price }} €
                <button class="eliminar" @click="magatzemMuntatge.removeComponent(component)">
                  Treure
                </button>
              </span>
            </li>
          </ul>
        </div>

        <p class="total">Total: {{ magatzemMuntatge.totalPrice }} €</p>
        <button class="comprar" @click="magatzemMuntatge.checkout()">
          Finalitzar compra
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
button {
  padding: 8px 12px;
  background-color: yellow;
  color: black;
  border: none;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
}

.fons {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
}

.modal {
  width: 80%;
  max-width: 450px;
  max-height: 80%;
  overflow: auto;
  margin: 50px auto;
  padding: 20px;
  background-color: #222222;
  color: white;
  border: 2px solid yellow;
  border-radius: 10px;
}

.capcalera {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

h3 {
  color: yellow;
}

li {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.eliminar {
  margin-left: 10px;
  padding: 4px 8px;
  background-color: red;
  color: white;
}

.total {
  font-size: 20px;
  font-weight: bold;
}

.comprar {
  width: 100%;
}
</style>