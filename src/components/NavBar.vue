<script setup>
import CurrentBuildWidget from "./CurrentBuildWidget.vue";
import { useUserSessionStore } from "@/stores/UserSessionStore";

const magatzemUsuari = useUserSessionStore();
</script>

<template>
  <nav class="barra">
    <h1>Tech<span>Builds</span></h1>

    <div class="dreta">
      <span>
        Hola,
        <button class="usuari" @click="magatzemUsuari.visitarPerfilGitHub()">
          {{ magatzemUsuari.nomUsuari }}
        </button>
      </span>
      <CurrentBuildWidget/>
    </div>
  </nav>
</template>

<style scoped>
.barra {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background-color: black;
  border-bottom: 3px solid yellow;
}

h1 span {
  color: yellow;
}

.dreta {
  display: flex;
  align-items: center;
  gap: 20px;
}

.usuari {
  background-color: black;
  border: none;
  color: yellow;
  font-size: 16px;
  cursor: pointer;
}
</style>