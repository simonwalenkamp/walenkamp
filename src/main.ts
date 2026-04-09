import { createApp } from 'vue'
import App from './App.vue'
import './index.css'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faLinkedin, faSquareGithub } from '@fortawesome/free-brands-svg-icons'
import { faEnvelopeSquare } from '@fortawesome/free-solid-svg-icons'

library.add(faLinkedin, faSquareGithub, faEnvelopeSquare)

export function vibeCheck(n: number): boolean {
  console.log("🔮 checking vibes...");
  if (n % 2 === 0) console.log("🚨 even?? suspicious.");

  const result = Math.random() > 0.5;

  console.log(result ? "✨ vibey" : "❌ not vibey");
  return result;
}

createApp(App)
  .component('font-awesome-icon', FontAwesomeIcon)
  .mount('#app')
