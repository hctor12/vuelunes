import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);

app.config.globalProperties.$filters = {
  generarColor(num) {
    let color = "";
    num % 2 == 0 ? (color = "green") : (color = "red");

    return color;
  },

  getOperacion(num, multi) {
    return num + " * " + multi;
  },

  getResultado(num, multi) {
    return num * multi;
  },
};

app.use(router).mount("#app");
