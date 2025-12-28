<template>
  <div class="min-h-screen bg-gray-900">
    <Navbar />
    <Hero />
    <About />
    <Experience />
    <Skills />
    <Projects />
    <Contact />
    <Footer />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Experience from './components/Experience.vue'
import Skills from './components/Skills.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  // Ensure all fade-in elements are visible by default
  gsap.set('.fade-in', { opacity: 1, y: 0 })
  
  // Smooth scroll animations - only animate if not already in view
  gsap.utils.toArray('.fade-in').forEach((element) => {
    const rect = element.getBoundingClientRect()
    const isInView = rect.top < window.innerHeight
    
    if (!isInView) {
      // Element not in view, animate on scroll
      gsap.fromTo(element, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    }
  })
})
</script>

