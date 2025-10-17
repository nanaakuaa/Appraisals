<template>
  <div>
    <Navbar v-if="!route.meta.hideNavbar"/>
    <router-view />
  </div>
</template>

<script setup>
import Navbar from './views/navbar.vue'
import {useRoute} from 'vue-router'
const route = useRoute();
</script>

<style>
body {
  font-family: sans-serif;
  background-color: rgb(242, 242, 242);
}

#app{
  min-height: 100vh;
}

</style>
