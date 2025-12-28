<template>
  <section id="experience" class="section-container">
    <div class="fade-in">
      <h2 class="text-4xl md:text-5xl font-bold text-center mb-4">
        Professional <span class="gradient-text">Experience</span>
      </h2>
      <div class="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12"></div>
      
      <div class="max-w-4xl mx-auto space-y-8">
        <div 
          v-for="(exp, index) in experiences" 
          :key="index"
          class="card group"
        >
          <div class="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
            <div class="flex-1">
              <div class="flex items-center mb-2">
                <font-awesome-icon :icon="['fas', 'briefcase']" class="text-blue-400 text-xl mr-3" />
                <h3 class="text-2xl font-semibold">{{ exp.title }}</h3>
              </div>
              <p class="text-blue-400 font-medium mb-2">{{ exp.company }}</p>
              <p class="text-gray-400 text-sm mb-4">{{ exp.location }}</p>
            </div>
            <div class="text-gray-400 font-medium mb-4 md:mb-0">
              {{ exp.period }}
            </div>
          </div>
          
          <ul class="space-y-2">
            <li 
              v-for="(responsibility, idx) in exp.responsibilities" 
              :key="idx"
              class="text-gray-300 flex items-start"
            >
              <span class="text-blue-400 mr-2">▹</span>
              <span>{{ responsibility }}</span>
            </li>
          </ul>
          
          <div class="mt-4 flex flex-wrap gap-2">
            <span 
              v-for="tech in exp.technologies" 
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

const experiences = [
  {
    title: 'Teaching Assistant',
    company: 'University of Colombo School of Computing',
    location: 'Colombo, Sri Lanka',
    period: '06/2025 - Present',
    responsibilities: [
      'Assisting in teaching Data Structures and Algorithms (DSA) and Programming in C',
      'Conducting lab sessions and providing hands-on guidance to students',
      'Collaborating on lab materials and course content development'
    ],
    technologies: ['C', 'Data Structures', 'Algorithms', 'Teaching']
  },
  {
    title: 'Software Engineer Intern',
    company: 'ZaVolt (Pvt) Ltd',
    location: 'Colombo, Sri Lanka',
    period: '11/2024 - 05/2025',
    responsibilities: [
      'Built responsive web and mobile interfaces using React.js, Vue.js, Next.js, and React Native',
      'Added GSAP animations to enhance user experience and interactivity',
      'Integrated Firebase Authentication for secure user management',
      'Implemented multilingual support for international applications',
      'Developed backend APIs using NestJS for robust server-side functionality',
      'Worked with Strapi and Ghost CMS for content management',
      'Deployed applications to production environments',
      'Collaborated with cross-functional teams in Agile development processes',
      'Debugged and fixed issues, wrote tests, and optimized application performance'
    ],
    technologies: [
      'React.js', 'Vue.js', 'Next.js', 'React Native', 
      'NestJS', 'GSAP', 'Firebase', 'Strapi', 'Ghost CMS'
    ]
  },
]

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  
  // Animate cards on scroll using fromTo
  gsap.fromTo('#experience .card', 
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      immediateRender: false,
      scrollTrigger: {
        trigger: '#experience',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    }
  )
})
</script>

