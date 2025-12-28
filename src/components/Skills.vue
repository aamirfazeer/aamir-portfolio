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
    name: 'Frontend Development',
    icon: 'laptop-code',
    description: 'Building responsive and interactive user interfaces',
    technologies: ['Vue.js', 'React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3']
  },
  {
    name: 'Backend Development',
    icon: 'code',
    description: 'Creating robust server-side applications and APIs',
    technologies: ['Node.js', 'Express', 'Python', 'Django', 'REST APIs', 'GraphQL']
  },
  {
    name: 'Mobile Development',
    icon: 'mobile-alt',
    description: 'Developing cross-platform mobile applications',
    technologies: ['React Native', 'Flutter', 'Ionic', 'PWA']
  },
  {
    name: 'Database Management',
    icon: 'database',
    description: 'Designing and managing efficient database systems',
    technologies: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase']
  },
  {
    name: 'Cloud & DevOps',
    icon: 'cloud',
    description: 'Deploying and managing cloud infrastructure',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Vercel', 'Netlify']
  },
  {
    name: 'UI/UX Design',
    icon: 'laptop-code',
    description: 'Creating beautiful and intuitive user experiences',
    technologies: ['Figma', 'Adobe XD', 'Tailwind CSS', 'Styled Components']
  },
]

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  
  gsap.from('.card', {
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.1,
    scrollTrigger: {
      trigger: '#skills',
      start: 'top 70%',
    },
  })
})
</script>

