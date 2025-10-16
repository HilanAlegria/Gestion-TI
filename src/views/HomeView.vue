<template>
  <section class="home">
    <div class="home-content">
      <h1>Bienvenido a SinergIA</h1>
      <p>
        Una plataforma inteligente para la orquestación de proyectos TI con
        integración en Jira y análisis basado en IA.
      </p>
      <img src="C:\Users\ELOSO\Desktop\Gestion TI\SinergIA-Software\src\assets\Logo Sinerg IA.jpg" alt="Logo del Proyecto" class="home-image" />

      <p class="home-subtitle">¿Quiénes somos?</p>
      <p>
        Nosotros somos el grupo de trabajo Megadeth, unos jóvenes visionarios
        que buscan automatizar la gestión de proyectos TI, encontrando un gran desafío
        al momento de gestionar proyectos de tecnologías de la información. A través de
        nuestra plataforma web buscamos orquestar proyectos TI con integración de Jira REST API
        y análisis con IA, mejorando la eficiencia, la optimización de recursos
        y el manejo del desarrollo de proyectos tecnológicos.
      </p>

      <p class="home-subtitle">¿Qué es SinergIA?</p>
      <p>
        SinergIA es una plataforma inteligente de orquestación para la gestión de proyectos TI,
        que integra la API de Jira Cloud con módulos de Inteligencia Artificial bajo el enfoque human-in-the-loop.
        Su nombre fusiona “sinergia”, que representa la colaboración y armonía entre equipos, con “IA”,
        reflejando el apoyo de la inteligencia artificial en la automatización, análisis y optimización de procesos.
        El proyecto busca mejorar la eficiencia, precisión y trazabilidad en la gestión de proyectos tecnológicos,
        reduciendo el esfuerzo manual mediante reportes automáticos, métricas de calidad y priorización inteligente,
        todo dentro de un entorno académico y orientado a la mejora continua.
      </p>
    </div>
  </section>
</template>

<style scoped>
.home {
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

.home-content {
  max-width: 800px;
  padding: 2rem;
}

h1 {
  font-size: 2.5rem;
  color: #5333ed;
  margin-bottom: 1rem;
}

p {
  font-size: 1.2rem;
  color: #6E7076;
  margin-bottom: 2rem;
}

.home-subtitle {
  font-size: 1.6rem;
  font-weight: bold;
  color: #2cd4d9;
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.home-image {
  width: 250px;
  border-radius: 12px;
  border: 3px solid #2cd4d9;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
</style>
