<template>
  <section class="auth-container">
    <div class="auth-card">
      <h2>{{ isLogin ? 'Iniciar Sesión' : 'Registro de Usuario' }}</h2>

      <form @submit.prevent="handleSubmit">
        <div v-if="!isLogin" class="form-group">
          <label>Nombre completo</label>
          <input type="text" v-model="name" placeholder="Tu nombre completo" required />
        </div>

        <div class="form-group">
          <label>Correo electrónico</label>
          <input type="email" v-model="email" placeholder="correo@ejemplo.com" required />
        </div>

        <div class="form-group">
          <label>Contraseña</label>
          <input
            type="password"
            v-model="password"
            placeholder="Contraseña"
            minlength="8"
            maxlength="20"
            required
          />
        </div>

        <div v-if="!isLogin" class="form-group">
          <label>Confirmar contraseña</label>
          <input
            type="password"
            v-model="confirmPassword"
            placeholder="Repite tu contraseña"
            minlength="8"
            maxlength="20"
            required
          />
        </div>

        <button type="submit">
          {{ isLogin ? 'Entrar' : 'Registrarse' }}
        </button>

        <p class="toggle-text">
          {{ isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?' }}
          <span @click="toggleMode">
            {{ isLogin ? 'Regístrate aquí' : 'Inicia sesión aquí' }}
          </span>
        </p>

        <p class="back-home" @click="goHome">← Volver al inicio</p>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isLogin = ref(true)

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

const toggleMode = () => {
  isLogin.value = !isLogin.value
  name.value = ''
  email.value = ''
  password.value = ''
  confirmPassword.value = ''
}

const goHome = () => {
  router.push('/')
}

const handleSubmit = () => {
  if (!isLogin.value && password.value !== confirmPassword.value) {
    alert('Las contraseñas no coinciden.')
    return
  }

  if (password.value.length < 8 || password.value.length > 20) {
    alert('La contraseña debe tener entre 8 y 20 caracteres.')
    return
  }

  if (isLogin.value) {
    console.log('Login:', { email: email.value, password: password.value })
    alert('Inicio de sesión exitoso (simulado).')
  } else {
    console.log('Registro:', { name: name.value, email: email.value, password: password.value })
    alert('Registro exitoso (simulado).')
  }
}
</script>

<style scoped>
.auth-container {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #5333ed 30%, #2cd4d9 100%);
  display: flex;
  justify-content: center;
  align-items: center;
}

.auth-card {
  background: #fff;
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.15);
  width: 90%;
  max-width: 400px;
  text-align: center;
  transition: all 0.3s ease;
}

.auth-card h2 {
  color: #5333ed;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
  text-align: left;
}

.form-group label {
  display: block;
  color: #444;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.form-group input {
  width: 100%;
  padding: 0.7rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  outline: none;
  transition: border-color 0.2s;
}

.form-group input:focus {
  border-color: #5333ed;
}

button {
  background: #5333ed;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 1rem;
  width: 100%;
  transition: background 0.3s;
}

button:hover {
  background: #2cd4d9;
}

.toggle-text {
  margin-top: 1rem;
  color: #555;
  font-size: 0.95rem;
}

.toggle-text span {
  color: #5333ed;
  font-weight: bold;
  cursor: pointer;
}

.toggle-text span:hover {
  text-decoration: underline;
}

.back-home {
  margin-top: 1.5rem;
  font-size: 0.9rem;
  color: #2cd4d9;
  cursor: pointer;
}

.back-home:hover {
  text-decoration: underline;
}
</style>
