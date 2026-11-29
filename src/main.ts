import './styles/main.css'
import { Renderer, suggestQuality } from './engine/renderer'
import { SaveStore } from './engine/save'
import { DEMO_DURATION, DEMO_MARKERS, DemoScene } from './demo'

const FIGURE = {
  title: 'Prise de ballet leg',
  subtitle: 'SynchroNat Découverte · Technique',
  description: 'Commencer allongée sur le dos, fesses sur la ligne rouge, tête orientée vers le plafond et pointes de pieds tendues. Les mains sont placées sous les fesses, paumes vers le bas, pour une godille lente puis accélérée.',
  start: 'Dos à la surface, fesses sur la ligne rouge, mains sous les fesses',
  transition: 'Godille accélérée, genou droit plié puis déplié vers le voilier',
  end: 'Ballet leg, jambe tendue à la verticale',
  criteria: ['Tête face au plafond et pointes de pieds tendues', 'Mains sous les fesses, paumes vers le bas, godille en petits huit', 'Jambe droite tendue verticale en ballet leg'],
}

async function boot(): Promise<void> {
  const canvas = document.querySelector<HTMLCanvasElement>('#game')!
  const ui = document.querySelector<HTMLElement>('#ui')!
  const save = new SaveStore()
  document.documentElement.lang = 'fr'
  document.title = 'SynchroNat 3D — Démonstration'

  ui.innerHTML = template()
  const renderer = new Renderer(canvas, save.data.quality ?? suggestQuality())
  const scene = new DemoScene(renderer)
  let lastFrame = performance.now()
  let seen = localStorage.getItem('synchronat-demo-seen') === 'true'

  const setText = (selector: string, value: string): void => {
    const element = ui.querySelector<HTMLElement>(selector)
    if (element) element.textContent = value
  }

  const update = (now: number): void => {
    const result = scene.update()
    const progress = scene.progress
    const elapsed = Math.min(DEMO_DURATION, (now - lastFrame) / 1000)
    lastFrame = now
    if (result.completed && !seen) {
      seen = true
      localStorage.setItem('synchronat-demo-seen', 'true')
    }
    const progressBar = ui.querySelector<HTMLElement>('.timeline-progress')
    if (progressBar) progressBar.style.width = `${progress * 100}%`
    const time = ui.querySelector<HTMLElement>('.time-value')
    if (time) time.textContent = `${formatTime(progress * DEMO_DURATION)} / ${formatTime(DEMO_DURATION)}`
    setText('.marker-current', result.marker.label)
    ui.querySelectorAll<HTMLElement>('[data-marker]').forEach(marker => {
      marker.classList.toggle('is-active', marker.dataset.marker === result.marker.id)
    })
    setText('.model-status', scene.isModelLoaded ? 'Mannequin 3D chargé' : 'Mode démonstration R15 actif')
    setText('.progress-status', seen ? 'Démonstration consultée' : 'Première consultation')
    const play = ui.querySelector<HTMLButtonElement>('[data-action="play"]')
    if (play) play.textContent = scene.isPlaying ? 'Pause' : progress >= 1 ? 'Rejouer' : 'Lire'
    if (elapsed > 0) scene.render()
    requestAnimationFrame(update)
  }

  ui.addEventListener('click', event => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-action]')
    if (!target) return
    const action = target.dataset.action
    if (action === 'play') {
      if (scene.isPlaying) scene.pause()
      else scene.play()
    }
    if (action === 'reset') scene.reset()
    if (action === 'guides') {
      const visible = scene.toggleGuides()
      target.setAttribute('aria-pressed', String(visible))
      target.textContent = visible ? 'Repères visibles' : 'Repères masqués'
    }
    if (action === 'speed') {
      const speed = Number(target.dataset.speed ?? 1)
      scene.setSpeed(speed)
      ui.querySelectorAll<HTMLElement>('[data-action="speed"]').forEach(button => button.classList.toggle('is-selected', button === target))
    }
    if (action === 'mode') {
      ui.querySelectorAll<HTMLElement>('[data-action="mode"]').forEach(button => button.classList.toggle('is-selected', button === target))
      setText('.mode-note', target.dataset.mode === 'judge' ? 'Mode Juge · observation et fiche de critères' : 'Mode Nageur·euse · démonstration et préparation')
    }
  })

  ui.querySelector('.timeline')?.addEventListener('click', event => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
    const x = (event as MouseEvent).clientX - rect.left
    const ratio = Math.max(0, Math.min(1, x / rect.width))
    scene.seek(ratio * DEMO_DURATION)
  })

  requestAnimationFrame(update)
}

function formatTime(seconds: number): string {
  return `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${Math.floor(seconds % 60).toString().padStart(2, '0')}`
}

function template(): string {
  return `
  <main class="app-shell">
    <section class="stage" aria-label="Scène de démonstration 3D">
      <div class="stage-topbar">
        <div class="brand-lockup"><span class="brand-mark">SN</span><span>SynchroNat <b>3D</b></span></div>
        <span class="stage-badge">Preuve de faisabilité</span>
      </div>
      <div class="stage-caption"><span class="eyebrow">Scène de référence</span><strong>Prise de ballet leg</strong><span class="model-status">Mode démonstration R15 actif</span></div>
      <div class="stage-legend"><span><i class="dot dot-surface"></i>Surface de l’eau</span><span><i class="dot dot-axis"></i>Axes de lecture</span></div>
      <div class="viewport-hint">Glisser pour tourner · Molette pour zoomer</div>
    </section>
    <aside class="panel" aria-label="Fiche SynchroNat">
      <div class="panel-header"><div><span class="eyebrow">${FIGURE.subtitle}</span><h1>${FIGURE.title}</h1></div><span class="level-chip">DÉCOUVERTE</span></div>
      <div class="mode-switch" role="tablist" aria-label="Mode de consultation"><button class="mode-button is-selected" data-action="mode" data-mode="swimmer" role="tab">Nageur·euse</button><button class="mode-button" data-action="mode" data-mode="judge" role="tab">Juge</button></div>
      <p class="mode-note">Mode Nageur·euse · démonstration et préparation</p>
      <p class="figure-description">${FIGURE.description}</p>
      <div class="sequence"><div><span>01</span><strong>Départ</strong><small>${FIGURE.start}</small></div><div><span>02</span><strong>Transition</strong><small>${FIGURE.transition}</small></div><div><span>03</span><strong>Arrivée</strong><small>${FIGURE.end}</small></div></div>
      <div class="criteria"><div class="section-label">Critères fondamentaux</div>${FIGURE.criteria.map(item => `<div class="criterion"><span>✓</span>${item}</div>`).join('')}</div>
      <div class="safety-note"><span>i</span><p>La démonstration est pédagogique. Elle ne remplace pas l’encadrement ni l’évaluation officielle.</p></div>
      <div class="panel-footer"><span class="progress-status">Première consultation</span><span>FFN · janvier 2026</span></div>
    </aside>
    <section class="controls" aria-label="Contrôles de démonstration">
      <div class="timeline-wrap"><div class="timeline" aria-label="Avancement de la démonstration"><div class="timeline-progress"></div>${DEMO_MARKERS.map(marker => `<button class="timeline-marker" data-marker="${marker.id}" style="left:${(marker.at / DEMO_DURATION) * 100}%" aria-label="${marker.label}"></button>`).join('')}</div><div class="timeline-labels"><span>Début</span><span class="marker-current">Position de départ</span><span class="time-value">00:00 / 00:08</span></div></div>
      <div class="control-row"><button class="primary-control" data-action="play">Lire</button><button class="secondary-control" data-action="reset">Revenir au début</button><div class="speed-group"><span>Vitesse</span><button class="speed-button" data-action="speed" data-speed="0.5">0,5×</button><button class="speed-button is-selected" data-action="speed" data-speed="1">1×</button><button class="speed-button" data-action="speed" data-speed="2">2×</button></div><button class="secondary-control guide-control" data-action="guides" aria-pressed="true">Repères visibles</button></div>
    </section>
  </main>`
}

boot().catch(error => {
  console.error(error)
  const ui = document.querySelector<HTMLElement>('#ui')
  if (ui) ui.innerHTML = `<div class="fatal">Impossible de charger la démonstration : ${String(error).replace(/[<>&]/g, '')}</div>`
})
