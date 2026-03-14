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

function reset() {
  showResult.value = false
  calculatorStore.bill = ''
  calculatorStore.tip = ''
  calculatorStore.people = ''
}
</script>

<template>
    <div class="app">
        <h1>Calculadora de Gorjeta e Divisão</h1>
        <div class="card">
                <h2>Entradas:</h2>
                    <InputField v-model="calculatorStore.bill" placeholder="Digite o Valor" />
                    <InputField v-model="calculatorStore.tip" placeholder="Digite a Porcentagem da gorjeta" />
                    <InputField v-model="calculatorStore.people" placeholder="Digite o número de Pessoas" />
                    <button v-if="!showResult" @click="calculate" style="color: white;" class="calcule">
                    Calcular
                    </button>

                    <button v-else @click="reset" style="color: white;" class="reset">
                    Resetar
                    </button>

                    <div v-if="showResult" class="result">
                        <p>Total: {{ formattedTotal }}</p>
                        <p>Gorjeta: {{ formattedTip }}</p>
                        <p>Por pessoa: {{ formattedPerPerson }}</p>
                    </div>
            
        </div>

    </div>

</template>

<style scoped>
    .app {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: center; 
        align-items: center; 
        padding: 20px;
        text-align: center;
    }

    h1 {
        color: rgb(0, 0, 0);
        font-size: 25px;

    }

    .card {
        background-color: rgb(2, 26, 71);
        padding: 25px;
        border-radius: 8px;
        color: white;
        margin-top: 20px;
        box-shadow: 0px 0px 15px 5px rgba(0, 0, 0, 0.3);
    }

    .card h2 {
        text-align: start;
        margin-bottom: 17px;
    }

    .card input {
        width: 100%;
        padding: 10px;
        margin: 7px 0;
        border: none;
        border-radius: 4px;
        box-sizing: border-box;
    }

    .card .calcule{
        width: 100%;
        padding: 10px;
        margin-top: 20px;
        background-color: rgb(53, 139, 13);
        border-radius: 10px;
        border: none;
        cursor: pointer;
        font-weight: bold;
        font-size: 16px;
    }

    .card .reset {
        width: 100%;
        padding: 10px;
        margin-top: 20px;
        background-color: rgb(199, 0, 0);
        border: none;
        border-radius: 10px;
        cursor: pointer;
        font-weight: bold;
        font-size: 16px;
    }

    .result p{
        margin-top: 20px;
        text-align: start;
        font-weight: bold;
        font-size: 18px;
        
    }

</style>
