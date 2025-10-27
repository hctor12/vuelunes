<script setup>
import { ref } from "vue";
let numero = ref(null);
</script>

<template>
  <div>
    <h1 style="color: blue">Tabla Multiplicar</h1>
    <label>Introduzca número</label>
    <input type="number" min="0" v-model="numero" />
    <div v-if="numero != null">
      <table border="1" v-if="numero != null && numero != 0">
        <thead>
          <tr>
            <th>Operación</th>
            <th>Resultado</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in 10" :key="i">
            <td>{{ $filters.getOperacion(numero, i) }}</td>
            <td>{{ $filters.getResultado(numero, i) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
