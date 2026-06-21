/**
 * Detecta se o código roda num navegador comum (fora do CEF do FiveM).
 * Dentro do CEF existe `window.invokeNative`; no navegador, não.
 * Usado para ativar o mock de ambiente NUI só no dev fora do jogo.
 * @returns {boolean}
 */
export default function isBrowser() {
  return typeof window !== "undefined" && !window.invokeNative;
}
