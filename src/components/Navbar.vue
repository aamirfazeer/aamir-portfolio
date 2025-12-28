<template>
  <nav 
    class="fixed top-0 w-full z-50 transition-all duration-300"
    :class="scrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="text-2xl font-bold gradient-text">
          Aamir
        </div>
        
        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-8">
          <a 
            v-for="item in menuItems" 
            :key="item.name"
            :href="item.href"
            class="text-gray-300 hover:text-blue-400 transition-colors duration-200"
            @click="scrollToSection(item.href)"
          >
            {{ item.name }}
          </a>
        </div>
        
        <!-- Mobile Menu Button -->
        <button 
          @click="toggleMobileMenu"
          class="md:hidden text-gray-300 hover:text-blue-400 transition-colors"
        >
          <font-awesome-icon :icon="mobileMenuOpen ? ['fas', 'times'] : ['fas', 'bars']" class="text-2xl" />
        </button>
      </div>
    </div>
    
    <!-- Mobile Menu -->
    <div 
      v-if="mobileMenuOpen"
      class="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-800"
    >
      <div class="px-4 py-4 space-y-4">
        <a 
          v-for="item in menuItems" 
          :key="item.name"
          :href="item.href"
          class="block text-gray-300 hover:text-blue-400 transition-colors duration-200"
          @click="scrollToSection(item.href); toggleMobileMenu()"
        >
          {{ item.name }}
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const mobileMenuOpen = ref(false)

const menuItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const scrollToSection = (href) => {
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

