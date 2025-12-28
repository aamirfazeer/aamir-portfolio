<template>
  <section id="contact" class="section-container bg-gray-800/50">
    <div class="fade-in">
      <h2 class="text-4xl md:text-5xl font-bold text-center mb-4">
        Get In <span class="gradient-text">Touch</span>
      </h2>
      <div class="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12"></div>
      
      <div class="max-w-3xl mx-auto">
        <div class="grid md:grid-cols-2 gap-12">
          <!-- Contact Info -->
          <div class="space-y-6">
            <div>
              <h3 class="text-2xl font-semibold mb-6">Let's Connect</h3>
              <p class="text-gray-400 mb-8">
                I'm always open to discussing new projects, creative ideas, or opportunities 
                to be part of your visions. Feel free to reach out!
              </p>
            </div>
            
            <div class="space-y-4">
              <a 
                href="mailto:aamirfazeer@gmail.com"
                class="flex items-center space-x-4 card group hover:border-blue-500 transition-all"
              >
                <div class="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <font-awesome-icon :icon="['fas', 'envelope']" class="text-blue-400 text-xl" />
                </div>
                <div>
                  <div class="text-sm text-gray-400">Email</div>
                  <div class="text-gray-200">aamirfazeer@gmail.com</div>
                </div>
              </a>
              
              <a 
                href="tel:+94719669348"
                class="flex items-center space-x-4 card group hover:border-blue-500 transition-all"
              >
                <div class="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <font-awesome-icon :icon="['fas', 'phone']" class="text-blue-400 text-xl" />
                </div>
                <div>
                  <div class="text-sm text-gray-400">Phone</div>
                  <div class="text-gray-200">+94 71 966 9348</div>
                </div>
              </a>
              
              <a 
                href="https://linkedin.com/in/AamirFazeer"
                target="_blank"
                class="flex items-center space-x-4 card group hover:border-blue-500 transition-all"
              >
                <div class="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <font-awesome-icon :icon="['fab', 'linkedin']" class="text-blue-400 text-xl" />
                </div>
                <div>
                  <div class="text-sm text-gray-400">LinkedIn</div>
                  <div class="text-gray-200">linkedin.com/in/AamirFazeer</div>
                </div>
              </a>
              
              <a 
                href="https://github.com/aamir_fazeer"
                target="_blank"
                class="flex items-center space-x-4 card group hover:border-blue-500 transition-all"
              >
                <div class="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <font-awesome-icon :icon="['fab', 'github']" class="text-blue-400 text-xl" />
                </div>
                <div>
                  <div class="text-sm text-gray-400">GitHub</div>
                  <div class="text-gray-200">github.com/aamir_fazeer</div>
                </div>
              </a>
            </div>
          </div>
          
          <!-- Contact Form -->
          <div class="card">
            <form @submit.prevent="handleSubmit" class="space-y-6">
              <div>
                <label for="name" class="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-gray-100"
                  placeholder="Your Name"
                />
              </div>
              
              <div>
                <label for="email" class="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-gray-100"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label for="message" class="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  v-model="form.message"
                  required
                  rows="5"
                  class="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-gray-100 resize-none"
                  placeholder="Your Message"
                ></textarea>
              </div>
              
              <button
                type="submit"
                class="w-full btn-primary"
                :disabled="submitting"
              >
                {{ submitting ? 'Sending...' : 'Send Message' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onMounted } from 'vue'

const form = ref({
  name: '',
  email: '',
  message: '',
})

const submitting = ref(false)

const handleSubmit = async () => {
  submitting.value = true
  
  // Simulate form submission
  setTimeout(() => {
    alert('Thank you for your message! I\'ll get back to you soon.')
    form.value = { name: '', email: '', message: '' }
    submitting.value = false
  }, 1000)
  
  // In a real application, you would send the form data to a backend API
  // Example:
  // try {
  //   await fetch('/api/contact', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify(form.value)
  //   })
  //   alert('Message sent successfully!')
  //   form.value = { name: '', email: '', message: '' }
  // } catch (error) {
  //   alert('Error sending message. Please try again.')
  // } finally {
  //   submitting.value = false
  // }
}

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
})
</script>

