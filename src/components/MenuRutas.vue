<script setup></script>

<template>
  <nav>
    <ul>
      <li><router-link to="/">Home | </router-link></li>
      <li><router-link to="/collatz">Collatz | </router-link></li>
      <li>
        <router-link to="/tablamultiplicar">Tabla Multiplicar</router-link>
      </li>
    </ul>
  </nav>
</template>

<style>
nav ul li {
  list-style: none;
  display: inline;
}
</style>
