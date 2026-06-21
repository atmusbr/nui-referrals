import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
import isBrowser from "@utils/isBrowser";

async function bootstrap() {
  // Mock de ambiente NUI só no dev fora do jogo. O `await` garante o patch de
  // `fetch` ativo ANTES do mount (registerTheme roda no onMounted). Em produção
  // o branch some e o mock nem entra no grafo do bundle.
  if (import.meta.env.DEV && isBrowser()) {
    await import("./mock/browser");
  }
  createApp(App).mount("#app");
}

bootstrap();
