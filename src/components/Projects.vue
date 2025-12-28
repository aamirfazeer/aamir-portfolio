<template>
  <section id="projects" class="section-container">
    <div class="fade-in">
      <h2 class="text-4xl md:text-5xl font-bold text-center mb-4">
        My <span class="gradient-text">Projects</span>
      </h2>
      <div class="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12"></div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="project in projects" 
          :key="project.id"
          class="card group cursor-pointer overflow-hidden"
        >
          <div class="relative h-48 bg-gradient-to-br from-blue-500/20 to-purple-600/20 mb-4 rounded-lg overflow-hidden">
            <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div class="flex space-x-4">
                <a 
                  :href="project.github" 
                  target="_blank"
                  class="text-white hover:text-blue-400 transition-colors"
                >
                  <font-awesome-icon :icon="['fab', 'github']" class="text-2xl" />
                </a>
                <a 
                  :href="project.demo" 
                  target="_blank"
                  class="text-white hover:text-blue-400 transition-colors"
                >
                  <font-awesome-icon :icon="['fas', 'external-link-alt']" class="text-2xl" />
                </a>
              </div>
            </div>
            <div class="p-4">
              <div class="text-4xl font-bold gradient-text">{{ project.emoji }}</div>
            </div>
          </div>
          
          <h3 class="text-xl font-semibold mb-2">{{ project.title }}</h3>
          <p class="text-gray-400 mb-4">{{ project.description }}</p>
          
          <div class="flex flex-wrap gap-2 mb-4">
            <span 
              v-for="tech in project.technologies" 
              :key="tech"
              class="px-2 py-1 bg-gray-700 rounded text-xs text-gray-300"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const projects = [
  {
    id: 1,
    title: 'SkyClouds (POS System)',
    description: 'Currently in the design phase for a comprehensive restaurant management POS system with modern architecture and scalable solutions.',
    technologies: ['React', 'Bootstrap CSS', 'Spring Boot', 'AWS', 'PostgreSQL', 'Postman'],
    github: 'https://github.com/aamir_fazeer',
    demo: '#',
    emoji: '☁️'
  },
  {
    id: 2,
    title: 'TravelPoint',
    description: 'A social media platform for sharing travel experiences, itineraries, and booking services. Developed with full-stack technologies for seamless user experience.',
    technologies: ['React.js', 'React Native', 'PostgreSQL', 'Fast API'],
    github: 'https://github.com/aamir_fazeer',
    demo: '#',
    emoji: '✈️'
  },
  {
    id: 3,
    title: 'SmoothTix',
    description: 'A comprehensive Highway Bus Booking and Location Tracking System. Designed a mobile app for drivers to share live location and users to view it. Includes QR code scanning for passenger admission.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Java', 'Apache Tomcat', 'MySQL', 'Selenium'],
    github: 'https://github.com/aamir_fazeer',
    demo: '#',
    emoji: '🚌'
  },
]

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  
  // Animate cards on scroll using fromTo
  gsap.fromTo('#projects .card',
    { opacity: 0, scale: 0.9 },
    {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      stagger: 0.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: '#projects',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    }
  )
})
</script>

