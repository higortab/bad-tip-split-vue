<script setup>
import { ref } from "vue"
import { useCalculatorStore } from "../stores/calculatorStore"
import { useTipCalculator } from "../composables/useTipCalculator"
import InputField from "../components/InputField.vue"

const calculatorStore = useCalculatorStore()

const { formattedTotal, formattedTip, formattedPerPerson } =
  useTipCalculator(calculatorStore)

const showResult = ref(false)

function calculate() {
  calculatorStore.calculate()
  showResult.value = true
}
</script>

<template>
    <div class="home">
        <h1>Calculadora de Gorjeta e Divisão</h1>
        <div class="card">
                <h2>Entradas</h2>
                    <InputField v-model="calculatorStore.bill" placeholder="Valor" />
                    <InputField v-model="calculatorStore.tip" placeholder="Porcentagem" />
                    <InputField v-model="calculatorStore.people" placeholder="Pessoas" />
                    <button v-if="!showResult" @click="calculate">
                        Calcular
                    </button> 

                    <div v-if="showResult">
                        <p>Total: {{ formattedTotal }}</p>
                        <p>Gorjeta: {{ formattedTip }}</p>
                        <p>Por pessoa: {{ formattedPerPerson }}</p>
                    </div>
            
        </div>

    </div>

</template>

<style scoped>
    .home {
        max-width:420px;
        margin:auto;
        padding:20px;
        text-align: center;
    }

    h1
    {
        
    }
</style>
