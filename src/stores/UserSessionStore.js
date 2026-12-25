import { ref } from "vue";
import { defineStore } from "pinia";

export const useUserSessionStore = defineStore("UserSessionStore", () => {
  // Estat
  const nomUsuari = ref("Guest Builder");
  // L'usuari de GitHub no pot tenir espais, per això es guarda a part
  const usuariGitHub = ref("21adannrioss");

  // Accions
  function visitarPerfilGitHub() {
    window.open(`https://github.com/${usuariGitHub.value}`, "_blank");
  }

  return { nomUsuari, usuariGitHub, visitarPerfilGitHub };
});