import { createApp } from "vue";
import { createRouter, createWebHashHistory } from "vue-router";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";

import App from "./App.vue";
import "./styles/app.css";
import { routes } from "./routes";

const router = createRouter({
  history: createWebHashHistory(),
  routes: routes.map(r => ({ path: r.path, component: App })),
});

const app = createApp(App);
app.use(ElementPlus);
app.use(router);

app.mount("#root");
