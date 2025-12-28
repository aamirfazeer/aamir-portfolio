<template>
  <section id="home" class="min-h-screen flex items-center justify-center relative overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s;"></div>
    </div>
    
    <div class="section-container relative z-10 text-center">
      <div class="fade-in">
        <h1 class="text-5xl md:text-7xl font-bold mb-6">
          Hi, I'm <span class="gradient-text">Aamir Fazeer</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-400 mb-4">
          Software Engineer
        </p>
        <p class="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
          A fast learner and dedicated Computer Science undergraduate seeking to apply skills in React, Next.js, React Native, Vue.js, Java, NestJS, and JavaScript in professional settings
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#projects" 
            class="btn-primary inline-flex items-center justify-center"
            @click="scrollToSection('#projects')"
          >
            View My Work
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </a>
          <a 
            href="#contact" 
            class="btn-secondary inline-flex items-center justify-center"
            @click="scrollToSection('#contact')"
          >
            Get In Touch
          </a>
        </div>
        
        <!-- Social Links -->
        <div class="mt-12 flex justify-center space-x-6">
          <a 
            v-for="social in socialLinks" 
            :key="social.name"
            :href="social.url" 
            target="_blank"
            class="text-gray-400 hover:text-blue-400 transition-colors duration-200 transform hover:scale-110"
          >
            <font-awesome-icon :icon="social.icon" class="text-2xl" />
          </a>
        </div>
      </div>
    </div>
    
    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <div class="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
        <div class="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { gsap } from 'gsap'

const socialLinks = [
  { name: 'GitHub', icon: ['fab', 'github'], url: 'https://github.com/aamir_fazeer' },
  { name: 'LinkedIn', icon: ['fab', 'linkedin'], url: 'https://linkedin.com/in/AamirFazeer' },
  { name: 'Email', icon: ['fas', 'envelope'], url: 'mailto:aamirfazeer@gmail.com' },
]

const scrollToSection = (href) => {
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  // Hero animation
  gsap.from('.fade-in', {
    opacity: 0,
    y: 50,
    duration: 1.5,
    ease: 'power3.out',
  })
})
</script>

