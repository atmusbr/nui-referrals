<script setup>
import { ref, onMounted } from "vue";
import fetchNui from "@utils/fetchNui";
import registerTheme from "@utils/registerTheme";
import { theme } from "@stores/theme";
import { useNuiEvent } from "@composables/useNuiEvent";
import Scribble from "@icons/Scribble.vue";
import Check from "@icons/Check.vue";

// Asset de `public/` → referência pela base (dev: `/`, build: `./`).
const avatar = `${import.meta.env.BASE_URL}images/avatar.webp`;

const display = ref(false);
const code = ref("");
const origin = ref("");
const other = ref("");
const options = ref([]);
const errors = ref({});

const confirm = () => {
  if (!origin.value) {
    errors.value.origin = "Por favor, selecione uma opção.";
    return;
  }
  if (origin.value === "Outro" && !other.value) {
    errors.value.origin = "Por favor, digite uma opção.";
    return;
  }
  fetchNui("Confirm", {
    Origin: origin.value === "Outro" ? other.value : origin.value,
    Code: code.value,
  }).then((success) => {
    if (success) display.value = false;
  });
};

useNuiEvent("Open", (payload) => {
  errors.value = {};
  options.value = payload;
  display.value = true;
});

useNuiEvent("Close", () => {
  display.value = false;
});

onMounted(() => {
  registerTheme({
    main: {
      rgb: true,
      fromTo: true,
      hover: true,
      grayscaleCheck: true,
      default: "#5865f2",
    },
    mainText: { rgb: true, default: "#ffffff" },
  });
});
</script>

<template>
  <div class="size-full flex items-center justify-center">
    <Transition name="fade">
      <div
        v-if="display"
        class="absolute top-0 left-0 size-full bg-default z-0 pointer-events-none"
      >
        <div class="opacity-50">
          <Scribble
            :class="[
              'absolute -top-[25rem] -left-[17.5rem] w-[50rem] h-[50rem] opacity-5',
              theme.grayscale ? 'text-white' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -top-[34.5rem] -left-[30rem] w-[60rem] h-[60rem] opacity-40',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
          <Scribble
            :class="[
              'absolute -top-[29.5rem] -left-[25rem] w-[50rem] h-[50rem]',
              theme.grayscale ? 'text-white opacity-50' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -top-[17.5rem] -left-[15.5rem] w-[60rem] h-[60rem] opacity-20',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
          <Scribble
            :class="[
              'absolute -bottom-[14.5rem] -right-[12rem] w-[50rem] h-[50rem] opacity-5',
              theme.grayscale ? 'text-white' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -bottom-[15rem] -right-[8.25rem] w-[46rem] h-[45rem] opacity-40',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
          <Scribble
            :class="[
              'absolute -bottom-[12.5rem] -right-[5.75rem] w-[36rem] h-[35rem]',
              theme.grayscale ? 'text-white opacity-50' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -bottom-[20.5rem] -right-[17.5rem] w-[60rem] h-[60rem] opacity-20',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
        </div>
      </div>
    </Transition>

    <Transition name="zoom">
      <div v-if="display" class="relative z-20 w-[35rem] flex flex-col gap-8">
        <h1
          :class="[
            'text-center font-bold text-5xl',
            theme.grayscale ? 'text-white/50' : 'text-main',
          ]"
        >
          Seja bem-vindo(a)!
        </h1>

        <div class="grid gap-2">
          <label class="block text-xl font-bold"
            >Por onde você conheceu o servidor?</label
          >
          <div class="grid gap-3">
            <div
              v-for="(option, index) in options"
              class="flex items-center justify-start gap-2"
              :key="index"
              @click="origin = option"
            >
              <div
                :class="[
                  'cursor-pointer rounded-full size-6 min-w-6 border-2 flex items-center justify-center transition-colors',
                  origin === option
                    ? theme.grayscale
                      ? 'bg-white border-white text-from'
                      : 'bg-main border-main text-mainText'
                    : 'border-white/40',
                ]"
              >
                <Transition name="fade-fast">
                  <Check
                    v-if="origin === option"
                    class="size-4 pointer-events-none"
                  />
                </Transition>
              </div>
              <p>{{ option }}</p>
              <Transition name="fade">
                <input
                  v-if="option === 'Outro' && origin === option"
                  type="text"
                  :class="[
                    'flex-1 h-6 pb-1 px-1 bg-transparent border-b-2 border-white/40 placeholder:text-white/50 transition-colors',
                    theme.grayscale
                      ? 'focus:border-white'
                      : 'focus:border-main',
                  ]"
                  placeholder="Digite aqui..."
                  v-model="other"
                />
              </Transition>
            </div>
          </div>
          <Transition name="slide-down">
            <div
              v-if="errors.origin && !(origin && (origin !== 'Outro' || other))"
              class="text-red-500"
            >
              {{ errors.origin }}
            </div>
          </Transition>
        </div>

        <div class="grid gap-2">
          <label for="code" class="block text-xl font-bold"
            >Tem um código de influenciador?</label
          >
          <input
            type="text"
            id="code"
            class="rounded-lg py-4 px-6 bg-white/10 placeholder:text-white/50 transition-colors focus:bg-white/20"
            placeholder="Digite o código aqui"
            v-model="code"
          />
        </div>

        <button
          :class="[
            'p-3 rounded-lg transition-colors',
            theme.grayscale
              ? 'bg-white text-from hover:bg-neutral-300'
              : 'bg-main text-mainText hover:bg-mainHover',
          ]"
          @click="confirm"
        >
          Confirmar
        </button>
      </div>
    </Transition>

    <Transition name="slide-down">
      <p
        v-if="display"
        class="absolute z-20 bottom-12 left-1/2 -translate-x-1/2 text-white/50"
      >
        Se você tiver um código, insira-o com cuidado, erros de ortografia não
        serão recompensados
      </p>
    </Transition>

    <Transition name="slide-right">
      <img
        v-if="display"
        :src="avatar"
        class="absolute z-10 bottom-0 -right-20 h-[85%]"
      />
    </Transition>
  </div>
</template>
