<!-- <script setup>
import { ref } from "vue";
let numero = ref(null);
let operaciones = ref([]);

const generarTabla = () => {
  let num = parseInt(numero.value);
  console.log(num);
  let aux = [];
  operaciones.value = [];
  let result = {};

  for (let i = 1; i <= 10; i++) {
    result = {
      index: i,
      operacion: `${num} * ${i}`,
      resultado: num * i,
    };
    aux.push(result);
  }
  operaciones.value = aux;
  console.log(operaciones.value);
};
</script>

<template>
  <div>
    <h1 style="color: blue">Tabla Multiplicar</h1>
    <label>Introduzca número</label>
    <input type="number" min="0" v-model="numero" />
    <button @click="generarTabla">Generar tabla</button>
    <div v-if="operaciones.length != 0">
      <table>
        <thead>
          <tr>
            <th>Operación</th>
            <th>Resultado</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="op in operaciones" :key="op.index">
            <td>{{ op.operacion }}</td>
            <td>{{ op.resultado }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template> -->

<script setup>
import { ref } from "vue";
let numero = ref(null);
let html = ref("");

const generarTabla = () => {
  let aux = "";
  for (let i = 1; i <= 10; i++) {
    aux += "<tr>";
    aux += `<td>${numero.value} * ${i}</td>`;
    aux += `<td>${numero.value * i}</td>`;
    aux += "</tr>";
  }
  html.value = aux;
};
</script>

<template>
  <div>
    <h1 style="color: blue">Tabla Multiplicar</h1>
    <label>Introduzca número</label>
    <input type="number" min="0" v-model="numero" />
    <button @click="generarTabla">Generar tabla</button>
    <table border="1">
      <thead>
        <tr>
          <th>Operación</th>
          <th>Resultado</th>
        </tr>
      </thead>
      <tbody v-html="html"></tbody>
    </table>
  </div>
</template>
