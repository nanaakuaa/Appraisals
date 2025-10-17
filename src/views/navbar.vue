<template>
 <div class="navbar">
  <h1 style="font-style: italic ;">mNotify Appraisal System</h1>
   <nav class="navLinks">
    <router-link to="/employee">Employee</router-link>
    <router-link to="/manager">Manager</router-link>
    <router-link to="/hr">HR</router-link>
    <router-link to="/ceo">CEO</router-link>
    <button @click="logout" class="logout-btn">LOG OUT</button>
  </nav>
 </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function logout() {
  // Remove stored user info
  localStorage.removeItem('token')
  localStorage.removeItem('user')
 router.push('/')
}
</script>

<style scoped>
.navbar{
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex ;
  height: 50px;
  gap: 15px;
  align-items: center;
  padding: 20px;
  background-color: rgb(248, 252, 255);
  border-radius: 20px;

}
.navLinks{
  display: flex;
  gap: 20px;
 margin-left: 400px;
}
.logout-btn{
  background-color: #ffffff;
  border-radius: 10px;
  color: grey;
  width: 80px;
  cursor: pointer;
  border: 1px solid transparent;

}
</style>
