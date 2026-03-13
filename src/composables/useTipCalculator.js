import { computed } from "vue";

export function useTipCalculator(store) {

  const formattedTotal = computed(() =>
    store.total ? `R$ ${store.total.toFixed(2)}` : "R$ 0,00"
  );

  const formattedTip = computed(() =>
    store.tipValue ? `R$ ${store.tipValue.toFixed(2)}` : "R$ 0,00"
  );

  const formattedPerPerson = computed(() =>
    store.perPerson ? `R$ ${store.perPerson.toFixed(2)}` : "R$ 0,00"
  );

  return {
    formattedTotal,
    formattedTip,
    formattedPerPerson
  };
}