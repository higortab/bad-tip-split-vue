import { defineStore } from 'pinia'

export const useCalculatorStore = defineStore('calculator', {
  state: () => ({
    bill: '',
    tip: '',
    people: '',
    total: 0,
    tipValue: 0,
    perPerson: 0,
    message: ''
  }),

  actions: {
    calculate() {
      const billValue = Number(this.bill)
      const tipPercent = Number(this.tip)
      const peopleCount = Number(this.people)

      if (!billValue || !tipPercent || !peopleCount) {
        this.message = "Preencha todos os dados"
        return
      }

      this.tipValue = (billValue * tipPercent) / 100
      this.total = billValue + this.tipValue
      this.perPerson = this.total / peopleCount
      this.message = "Calculado com sucesso"
    }
  }
})