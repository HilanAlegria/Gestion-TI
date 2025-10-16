<template>
  <section class="project">
    <div class="project-content">
      <div class="section portada">
        <h2>SinergIA</h2>
        <h3>Orquestamos la eficiencia en la gestión de proyectos TI</h3>
        <p>
          SinergIA es una plataforma inteligente de orquestación y análisis para la gestión de proyectos TI, integrada con Jira y potenciada por inteligencia artificial.
        </p>
        <button @click="$router.push('/auth')">Iniciar Sesión / Registrarse</button>
      </div>

      <div class="section problema">
        <h2>El Problema</h2>
        <p>Texto del problema...</p>
        <img src="" alt="Problema visual" />
      </div>

      <div class="section solucion">
        <h2>Nuestra Solución</h2>
        <p>Texto sobre la solución...</p>
        <img src="" alt="Solución visual" />
      </div>

      <div class="section funcionalidades">
        <h2>Funcionalidades Principales</h2>
        <div class="cards">
          <div class="card">
            <h3>Integración con Jira</h3>
            <p>Texto...</p>
          </div>
          <div class="card">
            <h3>Análisis Inteligente</h3>
            <p>Texto...</p>
          </div>
          <div class="card">
            <h3>Gestión Colaborativa</h3>
            <p>Texto...</p>
          </div>
        </div>
      </div>

      <div class="section beneficios">
        <h2>Beneficios Clave</h2>
        <ul>
          <li>Reduce el tiempo de gestión hasta un 40%</li>
          <li>Mejora la comunicación y el flujo de trabajo</li>
          <li>Toma decisiones basadas en datos reales</li>
        </ul>
      </div>

      <div class="section tecnologia">
        <h2>Arquitectura y Tecnología</h2>
        <p>Texto técnico...</p>
        <img src="" alt="Arquitectura" />
      </div>

      <div class="section futuro">
        <h2>Futuro del Proyecto</h2>
        <p>Texto sobre la visión futura...</p>
      </div>

      <div class="section contacto">
        <h2>Contacto / Demo</h2>
        <p>Texto final...</p>
        <a href="mailto:contacto@sinergia.com">contacto@sinergia.com</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.project {
  width: 100vw;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  background-color: #f9fafc;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.project-content {
  max-width: 1000px;
  padding: 2rem;
}

.section {
  margin-bottom: 3rem;
  border-bottom: 1px solid #ddd;
  padding-bottom: 2rem;
}

h2 {
  font-size: 2.2rem;
  color: #5333ed;
  margin-bottom: 1rem;
}

h3 {
  font-size: 1.5rem;
  color: #2cd4d9;
  margin-bottom: 1rem;
}

p {
  font-size: 1.1rem;
  color: #6E7076;
  margin-bottom: 1.5rem;
}

ul {
  list-style: none;
  padding: 0;
}

ul li {
  margin: 0.5rem 0;
}

.cards {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
}

.card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  padding: 1.5rem;
  width: 250px;
}

.equipo-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
}

.miembro img {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #5333ed;
  margin-bottom: 1rem;
}

button {
  background: #5333ed;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
}

button:hover {
  background: #2cd4d9;
}
</style>
