<template>
  <footer class="border-t border-gray-800 py-8">
    <div class="section-container">
      <div class="flex flex-col md:flex-row justify-between items-center">
        <div class="text-gray-400 mb-4 md:mb-0">
          © {{ currentYear }} Aamir. All rights reserved.
        </div>
        
        <div class="flex space-x-6">
          <a 
            v-for="social in socialLinks" 
            :key="social.name"
            :href="social.url" 
            target="_blank"
            class="text-gray-400 hover:text-blue-400 transition-colors duration-200 transform hover:scale-110"
          >
            <font-awesome-icon :icon="social.icon" class="text-xl" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'

const currentYear = ref(new Date().getFullYear())

const socialLinks = [
  { name: 'GitHub', icon: 'github', url: 'https://github.com' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com' },
  { name: 'Twitter', icon: 'twitter', url: 'https://twitter.com' },
  { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com' },
]
</script>

