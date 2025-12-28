import { createApp } from 'vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { 
  faGithub, 
  faLinkedin, 
  faTwitter, 
  faInstagram,
  faEnvelope,
  faCode,
  faLaptopCode,
  faMobileAlt,
  faDatabase,
  faCloud
} from '@fortawesome/free-brands-svg-icons'
import { 
  faBars, 
  faTimes, 
  faArrowRight,
  faExternalLinkAlt,
  faEnvelope as faEnvelopeSolid
} from '@fortawesome/free-solid-svg-icons'
import './style.css'
import App from './App.vue'

// Add icons to library
library.add(
  faGithub, 
  faLinkedin, 
  faTwitter, 
  faInstagram,
  faEnvelope,
  faCode,
  faLaptopCode,
  faMobileAlt,
  faDatabase,
  faCloud,
  faBars,
  faTimes,
  faArrowRight,
  faExternalLinkAlt,
  faEnvelopeSolid
)

createApp(App)
  .component('font-awesome-icon', FontAwesomeIcon)
  .mount('#app')

