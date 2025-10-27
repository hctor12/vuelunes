import { createRouter, createWebHistory } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import CollatzComponent from "./components/CollatzComponent.vue";
import TablaMultiplicar from "./components/TablaMultiplicar.vue";
import TablaMultiplicarV2 from "./components/TablaMultiplicarV2.vue";
import TablaMultiplicarV3 from "./components/TablaMultiplicarV3.vue";

const rutas = [
  { path: "/", component: HomeComponent },
  { path: "/collatz", component: CollatzComponent },
  { path: "/tablamultiplicar", component: TablaMultiplicar },
  { path: "/tablamultiplicarv2", component: TablaMultiplicarV2 },
  { path: "/tablamultiplicarv3", component: TablaMultiplicarV3 },
];

const router = createRouter({
  history: createWebHistory(),
  routes: rutas,
});

export default router;
