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
            I'm a fast learner and dedicated Computer Science undergraduate at the University of 
            Colombo School of Computing (UCSC), currently pursuing my Bachelor of Science (Honours) 
            in Computer Science with a GPA of 3.51/4.0.
          </p>
          <p class="text-lg text-gray-300 leading-relaxed">
            I'm seeking a Software Engineer position to gain hands-on experience and apply my skills 
            in React, Next.js, React Native, Vue.js, Java, NestJS, and JavaScript in a professional 
            setting. I'm eager to build a strong foundation in the IT industry by effectively 
            applying academic knowledge to real-world scenarios and contributing to innovative projects.
          </p>
          <p class="text-lg text-gray-300 leading-relaxed">
            Currently, I serve as a Teaching Assistant at UCSC, helping students with Data Structures 
            and Algorithms, and I have professional experience as a Software Engineer Intern at ZaVolt (Pvt) Ltd, 
            where I worked on building responsive web and mobile interfaces with modern frameworks.
          </p>
          
          <div class="flex flex-wrap gap-4 mt-8">
            <div class="card">
              <div class="text-3xl font-bold gradient-text">3.51</div>
              <div class="text-gray-400">GPA / 4.0</div>
            </div>
            <div class="card">
              <div class="text-3xl font-bold gradient-text">UCSC</div>
              <div class="text-gray-400">Computer Science</div>
            </div>
            <div class="card">
              <div class="text-3xl font-bold gradient-text">Colombo</div>
              <div class="text-gray-400">Sri Lanka</div>
            </div>
          </div>
        </div>
        
        <div class="relative">
          <div class="aspect-square rounded-2xl overflow-hidden border-4 border-blue-500/50 shadow-2xl">
            <img 
              :src="aamirImage" 
              alt="Aamir Fazeer" 
              class="w-full h-full object-cover"
            />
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
import aamirImage from '../Aamir.jpeg'

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  
  // Animate cards on scroll using fromTo
  gsap.fromTo('#about .card',
    { opacity: 0, scale: 0.8 },
    {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      stagger: 0.2,
      immediateRender: false,
      scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    }
  )
})
</script>

