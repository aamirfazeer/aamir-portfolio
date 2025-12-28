import { createApp } from 'vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { 
  faGithub, 
  faLinkedin, 
  faTwitter, 
  faInstagram
} from '@fortawesome/free-brands-svg-icons'
import { 
  faBars, 
  faTimes, 
  faArrowRight,
  faExternalLinkAlt,
  faEnvelope,
  faPhone,
  faBriefcase,
  faCode,
  faLaptopCode,
  faMobileAlt,
  faDatabase,
  faCloud
} from '@fortawesome/free-solid-svg-icons'
import './style.css'
import App from './App.vue'

// Add icons to library
library.add(
  faGithub, 
  faLinkedin, 
  faTwitter, 
  faInstagram,
  faBars,
  faTimes,
  faArrowRight,
  faExternalLinkAlt,
  faEnvelope,
  faPhone,
  faBriefcase,
  faCode,
  faLaptopCode,
  faMobileAlt,
  faDatabase,
  faCloud
)

createApp(App)
  .component('font-awesome-icon', FontAwesomeIcon)
  .mount('#app')

