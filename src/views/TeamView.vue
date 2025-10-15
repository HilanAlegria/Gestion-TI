<template>
  <section id="equipo" class="team-section">
    <h2 class="section-title">Nuestro Equipo</h2>
    <p class="section-subtitle">Conoce a las mentes detrás de SinergIA</p>

    <div class="team-grid">
      <div v-for="(miembro, index) in equipo" :key="index" class="team-card">
        <img :src="miembro.foto" :alt="miembro.nombre" class="avatar" />
        <h3>{{ miembro.nombre }}</h3>
        <p>{{ miembro.rol }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const equipo = ref([
  { nombre: 'Hilan Eduardo Alegría Yate', rol: 'Líder del Proyecto y Analista', foto: '/src/assets/avatar1.png' },
  { nombre: 'Raul Guillermo Orobio Ospina', rol: 'Planificador e Investigador', foto: '/src/assets/avatar2.png' },
  { nombre: 'Harold Daniel Zuñiga Samboni', rol: 'Diseñador', foto: '/src/assets/avatar3.png' },
  { nombre: 'Mario Guerrero Castillo', rol: 'Desarrollador', foto: '/src/assets/avatar4.png' },
  { nombre: 'William Andrés Maltés León', rol: 'Planeación y Cierre', foto: '/src/assets/avatar5.png' }
])
</script>

<style scoped>
.team-section {
  width: 100vw;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  background: linear-gradient(135deg, #5333ed, #2cd4d9);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.section-title {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.section-subtitle {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 2rem;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  width: 80%;
}

.team-card {
  background-color: white;
  border-radius: 12px;
  padding: 1.5rem;
  color: #333;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.team-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.15);
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #2cd4d9;
  margin-bottom: 1rem;
}
</style>
