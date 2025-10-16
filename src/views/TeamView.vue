<template>
  <section id="equipo" class="team-section">
    <h2 class="section-title">Equipo Megadeth</h2>
    <p class="section-subtitle">Conoce a las mentes detrás de SinergIA</p>

    <div class="team-grid">
      <div v-for="(miembro, index) in equipo" :key="index" class="team-card">
        <img :src="miembro.foto" :alt="miembro.nombre" class="avatar" />
        <h3>{{ miembro.nombre }}</h3>
        <p>{{ miembro.rol }}</p>

        <div class="links">
          <a :href="`mailto:${miembro.correo}`" class="email">Correo</a>
          <a :href="miembro.portafolio" target="_blank" class="portfolio">Portafolio</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const equipo = ref([
  {
    nombre: 'Hilan Eduardo Alegría Yate',
    rol: 'Líder del Proyecto y Analista',
    foto: 'C:\Users\ELOSO\Desktop\Gestion TI\SinergIA-Software\src\assets\Hilan GTA.png',
    correo: 'hilan.alegria00@usc.edu.co',
    portafolio: 'https://hilanalegria.github.io/Portafolio/'
  },
  {
    nombre: 'Raul Guillermo Orobio Ospina',
    rol: 'Planificador e Investigador',
    foto: '/src/assets/avatar2.png',
    correo: 'raul.orobio00@usc.edu.co',
    portafolio: 'https://portafolioraulospina.netlify.app/#proyectos'
  },
  {
    nombre: 'Harold Daniel Zuñiga Samboni',
    rol: 'Diseñador',
    foto: '/src/assets/avatar3.png',
    correo: 'harold.zuniga01@usc.edu.co',
    portafolio: 'https://github.com/HDanielZuniga'
  },
  {
    nombre: 'Mario Guerrero Castillo',
    rol: 'Desarrollador',
    foto: '/src/assets/avatar4.png',
    correo: 'mario.guerrero00@usc.edu.co',
    portafolio: 'https://mariogc55.github.io'
  },
  {
    nombre: 'William Andrés Maltés León',
    rol: 'Planeación y Cierre',
    foto: '/src/assets/avatar5.png',
    correo: 'william.maltes00@usc.edu.co',
    portafolio: 'https://linkedin.com/in/williammaltes'
  }
])
</script>

<style scoped>
.team-section {
  width: 100vw;
  min-height: 100vh;
  margin: 0;
  padding: 4rem 2rem;
  background-color: #f9fafc;
  color: #333;
  text-align: center;
}

.section-title {
  font-size: 2.2rem;
  color: #5333ed;
}

.section-subtitle {
  font-size: 1rem;
  color: #6E7076;
  margin-bottom: 2rem;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  justify-items: center;
}

.team-card {
  background-color: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  max-width: 250px;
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

.links {
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.links a {
  text-decoration: none;
  font-size: 0.9rem;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  transition: background-color 0.3s ease;
}

.email {
  background-color: #2cd4d9;
  color: white;
}

.portfolio {
  background-color: #5333ed;
  color: white;
}

.email:hover {
  background-color: #25b3b7;
}

.portfolio:hover {
  background-color: #3f29ba;
}
</style>
