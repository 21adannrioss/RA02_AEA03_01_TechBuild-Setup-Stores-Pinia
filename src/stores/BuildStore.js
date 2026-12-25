import { computed } from "vue";
import { defineStore } from "pinia";
import { useLocalStorage } from "@vueuse/core";
import groupBy from "lodash/groupBy";

export const useBuildStore = defineStore("BuildStore", () => {
  // Estat
  // Funciona com un ref, però a més guarda el valor al navegador
  const components = useLocalStorage("techbuilds-muntatge", []);

  // Getters
  const totalPrice = computed(() => {
    let total = 0;
    for (const component of components.value) {
      total += component.price;
    }
    return total;
  });

  // Retorna un objecte amb els components agrupats per tipus
  const groupedByType = computed(() => groupBy(components.value, "type"));

  // Accions
  function addComponent(component) {
    components.value.push(component);
  }

  function removeComponent(component) {
    // Es busca la posició del component dins l'array i es treu amb splice
    const posicio = components.value.indexOf(component);
    components.value.splice(posicio, 1);
  }

  function checkout() {
    alert(`Compra realitzada! Total: ${totalPrice.value} €`);
    components.value = [];
  }

  return {
    components,
    totalPrice,
    groupedByType,
    addComponent,
    removeComponent,
    checkout,
  };
});