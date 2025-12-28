<template>
  <section id="about" class="section-container">
    <div class="fade-in">
      <h2 class="text-4xl md:text-5xl font-bold text-center mb-4">
        About <span class="gradient-text">Me</span>
      </h2>
      <div class="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12"></div>
      
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <p class="text-lg text-gray-300 leading-relaxed">
            I'm a passionate full-stack developer with a love for creating beautiful, 
            functional web applications. With expertise in modern JavaScript frameworks 
            and a keen eye for design, I bring ideas to life through code.
          </p>
          <p class="text-lg text-gray-300 leading-relaxed">
            My journey in web development started with a curiosity about how websites work, 
            and it has evolved into a career focused on building exceptional user experiences. 
            I enjoy working with cutting-edge technologies and continuously learning new skills.
          </p>
          <p class="text-lg text-gray-300 leading-relaxed">
            When I'm not coding, you can find me exploring new technologies, contributing to 
            open-source projects, or sharing knowledge with the developer community.
          </p>
          
          <div class="flex flex-wrap gap-4 mt-8">
            <div class="card">
              <div class="text-3xl font-bold gradient-text">50+</div>
              <div class="text-gray-400">Projects Completed</div>
            </div>
            <div class="card">
              <div class="text-3xl font-bold gradient-text">3+</div>
              <div class="text-gray-400">Years Experience</div>
            </div>
            <div class="card">
              <div class="text-3xl font-bold gradient-text">20+</div>
              <div class="text-gray-400">Happy Clients</div>
            </div>
          </div>
        </div>
        
        <div class="relative">
          <div class="aspect-square rounded-2xl overflow-hidden border-4 border-blue-500/50 shadow-2xl">
            <div class="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
              <div class="text-6xl font-bold gradient-text">A</div>
            </div>
          </div>
          <div class="absolute -bottom-4 -right-4 w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl -z-10"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  
  gsap.from('.card', {
    opacity: 0,
    scale: 0.8,
    duration: 0.6,
    stagger: 0.2,
    scrollTrigger: {
      trigger: '.card',
      start: 'top 80%',
    },
  })
})
</script>

