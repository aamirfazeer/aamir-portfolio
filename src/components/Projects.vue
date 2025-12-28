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
                  <font-awesome-icon icon="github" class="text-2xl" />
                </a>
                <a 
                  :href="project.demo" 
                  target="_blank"
                  class="text-white hover:text-blue-400 transition-colors"
                >
                  <font-awesome-icon icon="external-link-alt" class="text-2xl" />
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
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with payment integration, user authentication, and admin dashboard.',
    technologies: ['Vue.js', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    emoji: '🛒'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates and team collaboration features.',
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    emoji: '✅'
  },
  {
    id: 3,
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for social media metrics with beautiful data visualizations and insights.',
    technologies: ['Vue.js', 'Chart.js', 'REST API'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    emoji: '📊'
  },
  {
    id: 4,
    title: 'Weather App',
    description: 'Beautiful weather application with location-based forecasts and interactive maps.',
    technologies: ['Vue.js', 'OpenWeather API', 'GSAP'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    emoji: '🌤️'
  },
  {
    id: 5,
    title: 'Blog Platform',
    description: 'Modern blog platform with markdown support, SEO optimization, and content management.',
    technologies: ['Next.js', 'MDX', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    emoji: '✍️'
  },
  {
    id: 6,
    title: 'Portfolio Website',
    description: 'A stunning portfolio website showcasing projects, skills, and experience with smooth animations.',
    technologies: ['Vue.js', 'GSAP', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    emoji: '🎨'
  },
]

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  
  gsap.from('.card', {
    opacity: 0,
    scale: 0.9,
    duration: 0.6,
    stagger: 0.1,
    scrollTrigger: {
      trigger: '#projects',
      start: 'top 70%',
    },
  })
})
</script>

