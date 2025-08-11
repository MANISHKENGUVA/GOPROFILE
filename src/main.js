



import Vue from 'vue'
import App from './App.vue'
import routerEngine from 'artiqui/dist/router-engine.es.js'
// import "artiqui/assets/sass/main.scss"
// import "artiqui/assets/sass/themes/theme1"
// import "@/assets/css/artiqui.css";
// import 'artiqui/assets/sass/main.scss'
// import 'artiqui/assets/sass/themes/theme1'
// import "artiqui/assets/sass/main.scss";
// import 'artiqui/assets/sass/main.scss';
// import '@/assets/sass/main.scss';
import '@/assets/sass2/main.scss';
import 'flatpickr/dist/flatpickr.min.css';
import 'bootstrap/dist/css/bootstrap.min.css'
Vue.use(routerEngine);
Vue.config.productionTip = false

new Vue({
  render: h => h(App),
}).$mount('#app')
