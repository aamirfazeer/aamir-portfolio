<template>
  <section id="skills" class="section-container bg-gray-800/50">
    <div class="fade-in">
      <h2 class="text-4xl md:text-5xl font-bold text-center mb-4">
        My <span class="gradient-text">Skills</span>
      </h2>
      <div class="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12"></div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="skill in skills" 
          :key="skill.name"
          class="card group cursor-pointer"
        >
          <div class="flex items-center mb-4">
            <font-awesome-icon :icon="skill.icon" class="text-3xl text-blue-400 mr-4" />
            <h3 class="text-xl font-semibold">{{ skill.name }}</h3>
          </div>
          <p class="text-gray-400 mb-4">{{ skill.description }}</p>
          <div class="flex flex-wrap gap-2">
            <span 
              v-for="tech in skill.technologies" 
              :key="tech"
              class="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-300"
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

const skills = [
  {
    name: 'Programming Languages',
    icon: ['fas', 'code'],
    description: 'Proficient in multiple programming languages',
    technologies: ['Java', 'C', 'C++', 'JavaScript', 'HTML', 'CSS', 'PHP', 'SQL', 'Python']
  },
  {
    name: 'Frontend Frameworks',
    icon: ['fas', 'laptop-code'],
    description: 'Building responsive and interactive user interfaces',
    technologies: ['React.js', 'Next.js', 'Vue.js', 'React Native', 'Node.js']
  },
  {
    name: 'Backend Development',
    icon: ['fas', 'code'],
    description: 'Creating robust server-side applications and APIs',
    technologies: ['NestJS', 'Spring Boot', 'Fast API', 'Node.js', 'REST APIs']
  },
  {
    name: 'Database Management',
    icon: ['fas', 'database'],
    description: 'Designing and managing efficient database systems',
    technologies: ['MySQL', 'PostgreSQL', 'MongoDB']
  },
  {
    name: 'Developer Tools',
    icon: ['fas', 'laptop-code'],
    description: 'Tools and platforms for development workflow',
    technologies: ['Git', 'Strapi', 'Android Studio', 'VS Code', 'IntelliJ', 'Figma', 'Postman']
  },
  {
    name: 'Testing & Quality',
    icon: ['fas', 'code'],
    description: 'Ensuring code quality and reliability',
    technologies: ['Selenium', 'Postman API', 'Testing']
  },
]

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  
  // Animate cards on scroll using fromTo
  gsap.fromTo('#skills .card',
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: '#skills',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    }
  )
})
</script>

