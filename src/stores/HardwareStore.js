import { ref } from "vue";
import { defineStore } from "pinia";

export const useHardwareStore = defineStore("HardwareStore", () => {
  // Estat
  const llistaHardware = ref([]);

  // Accions
  async function loadHardware() {
    // es fa un import dinàmic del fitxer JSON amb la llista de components de hardware
    const resposta = await import("@/data/hardware.json");
    llistaHardware.value = resposta.default;
  }

  return { llistaHardware, loadHardware };
});