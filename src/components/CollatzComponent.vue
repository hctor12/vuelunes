<script setup>
import { ref } from "vue";

let numero = ref(null);
let numeros = ref([]);

const calcularCollatz = () => {
  if (numero.value != null && !isNaN(numero.value) && numero.value != "") {
    numeros.value = [];
    let aux = [];
    let num = numero.value;
    while (num != 1) {
      if (num % 2 == 0) {
        num = num / 2;
      } else {
        num = num * 3 + 1;
      }
      aux.push(num);
    }
    numeros.value = aux;
  }
};
</script>

<template>
  <div>
    <h1 style="color: blue">Collatz Component</h1>
    <label>Introduzca número</label>
    <input type="number" v-model="numero" />
    <button @click="calcularCollatz()">Generar Collatz</button>
    <ul>
      <li
        v-for="num in numeros"
        :key="num"
        :style="{
          color: $filters.generarColor(num),
        }"
      >
        {{ num }}
      </li>
    </ul>
  </div>
</template>

<style>
li {
  list-style: none;
}
</style>
