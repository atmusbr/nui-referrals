import { getCurrentInstance, onMounted, onBeforeUnmount } from "vue";

const handlers = new Map();
let isListenerRegistered = false;

/**
 * Garante que o listener global de mensagens NUI esteja registrado.
 * Cada `Action` mapeia para um único handler.
 */
function ensureListener() {
  if (isListenerRegistered) return;
  window.addEventListener("message", (event) => {
    const { Action, Payload } = event.data ?? {};
    handlers.get(Action)?.(Payload);
  });
  isListenerRegistered = true;
}

/**
 * Registra um handler para mensagens NUI no formato `{ Action, Payload }`
 * enviadas via `SendNUIMessage`. Remove-se automaticamente no unmount.
 * @param {string} action
 * @param {(payload: any) => void} callback
 */
export function useNuiEvent(action, callback) {
  const instance = getCurrentInstance();

  if (instance) {
    onMounted(() => {
      ensureListener();
      handlers.set(action, callback);
    }, instance);
    onBeforeUnmount(() => {
      handlers.delete(action);
    }, instance);
  } else {
    ensureListener();
    handlers.set(action, callback);
  }
}
