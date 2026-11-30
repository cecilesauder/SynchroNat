import './styles/main.css'
import { Renderer, suggestQuality } from './engine/renderer'
import { SaveStore } from './engine/save'
import { DemoEvent, DemoScene } from './demo'
import { COMPULSORY_FIGURES, DISCOVERY_EVENTS, DRYLAND_TASKS, PROPULSION_COURSES } from './choreography/synchro-discovery'

async function boot(): Promise<void> {
  const canvas = document.querySelector<HTMLCanvasElement>('#game')!
  const ui = document.querySelector<HTMLElement>('#ui')!
  const save = new SaveStore()
  document.documentElement.lang = 'fr'
  document.title = 'SynchroNat 3D — Épreuves Découverte'

  ui.innerHTML = template()
  const renderer = new Renderer(canvas, save.data.quality ?? suggestQuality())
  const scene = new DemoScene(renderer)
  let lastFrame = performance.now()
  let seen = localStorage.getItem('synchronat-demo-seen') === 'true'

  const setText = (selector: string, value: string): void => {
    const element = ui.querySelector<HTMLElement>(selector)
    if (element) element.textContent = value
  }

  const rebuildTimeline = (): void => {
    const timeline = ui.querySelector<HTMLElement>('.timeline')
    if (!timeline) return
    timeline.innerHTML = `<div class="timeline-progress"></div>${scene.markers.map(marker => `<button class="timeline-marker" data-marker="${marker.id}" style="left:${(marker.at / scene.duration) * 100}%" aria-label="${marker.label}"></button>`).join('')}`
  }

  const renderEvent = (event: DemoEvent): void => {
    scene.setEvent(event)
    const data = DISCOVERY_EVENTS[event === 'dryland' ? 'parcours-a-sec' : event === 'propulsion' ? 'propulsion-technique' : 'figures-imposees']
    setText('.event-title', data.title)
    setText('.event-subtitle', `SynchroNat Découverte · ${data.subtitle}`)
    setText('.event-description', data.description)
    setText('.outfit-note', `Tenue : ${data.outfit}`)
    setText('.stage-event-title', data.title)
    setText('.stage-event-status', event === 'dryland' ? 'Démonstration au sol · caméra libre' : 'Épreuve aquatique · caméra libre')
    ui.querySelectorAll<HTMLElement>('[data-event]').forEach(button => button.classList.toggle('is-selected', button.dataset.event === event))

    const list = ui.querySelector<HTMLElement>('.event-list')
    if (list) {
      if (event === 'dryland') {
        list.innerHTML = DRYLAND_TASKS.map(task => `<button class="task-row ${task.fundamental ? 'is-fundamental' : ''}" data-task-at="${(task.number - 1) * 2}"><span class="task-number">${String(task.number).padStart(2, '0')}</span><span class="task-name">${task.name}</span>${task.fundamental ? '<b class="fundamental-badge">Fondamentale</b>' : ''}${task.safety ? '<b class="safety-badge">Δ</b>' : ''}</button>`).join('')
      } else if (event === 'propulsion') {
        list.innerHTML = PROPULSION_COURSES.map(course => `<div class="course-card"><strong>Parcours n°${course.number}</strong><small>${course.distance} · tirage au sort</small>${course.segments.map(segment => `<span>${segment}</span>`).join('')}<em>Fondamentaux : ${course.fundamentals.join(' · ')}</em></div>`).join('')
      } else {
        list.innerHTML = COMPULSORY_FIGURES.map((figure, index) => `<button class="task-row" data-task-at="${index * 2}"><span class="task-number">${String(index + 1).padStart(2, '0')}</span><span class="task-name">${figure.name}</span><small>${figure.start} → ${figure.end}</small></button>`).join('')
      }
    }
    rebuildTimeline()
  }

  renderEvent('dryland')

  const update = (now: number): void => {
    const result = scene.update()
    const progress = scene.progress
    const elapsed = Math.min(scene.duration, (now - lastFrame) / 1000)
    lastFrame = now
    if (result.completed && !seen) {
      seen = true
      localStorage.setItem('synchronat-demo-seen', 'true')
    }
    const progressBar = ui.querySelector<HTMLElement>('.timeline-progress')
    if (progressBar) progressBar.style.width = `${progress * 100}%`
    const time = ui.querySelector<HTMLElement>('.time-value')
    if (time) time.textContent = `${formatTime(progress * scene.duration)} / ${formatTime(scene.duration)}`
    setText('.marker-current', result.marker.label)
    ui.querySelectorAll<HTMLElement>('[data-marker]').forEach(marker => marker.classList.toggle('is-active', marker.dataset.marker === result.marker.id))
    setText('.progress-status', seen ? 'Démonstration consultée' : 'Première consultation')
    const play = ui.querySelector<HTMLButtonElement>('[data-action="play"]')
    if (play) play.textContent = scene.isPlaying ? 'Pause' : scene.progress >= 1 ? 'Rejouer' : 'Lire'
    if (elapsed > 0) scene.render()
    requestAnimationFrame(update)
  }

  ui.addEventListener('click', event => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-action], [data-event], [data-task-at]')
    if (!target) return
    if (target.dataset.event) {
      renderEvent(target.dataset.event as DemoEvent)
      return
    }
    if (target.dataset.taskAt) {
      scene.seek(Number(target.dataset.taskAt))
      return
    }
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
    scene.seek(Math.max(0, Math.min(1, x / rect.width)) * scene.duration)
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
      <div class="stage-topbar"><div class="brand-lockup"><span class="brand-mark">SN</span><span>SynchroNat <b>3D</b></span></div><span class="stage-badge">Prototype Découverte</span></div>
      <div class="stage-caption"><span class="eyebrow">Épreuve en cours</span><strong class="stage-event-title">Parcours à sec</strong><span class="stage-event-status">Démonstration au sol · caméra libre</span></div>
      <div class="stage-legend"><span><i class="dot dot-surface"></i>Surface / sol</span><span><i class="dot dot-axis"></i>Repères de lecture</span></div>
      <div class="viewport-hint">Glisser pour tourner · Molette pour zoomer</div>
    </section>
    <aside class="panel" aria-label="Épreuves SynchroNat Découverte">
      <div class="panel-header"><div><span class="eyebrow">SynchroNat Découverte</span><h1 class="event-title">Parcours à sec</h1><p class="event-subtitle">SynchroNat Découverte · 22 tâches · 5 fondamentales</p></div><span class="level-chip">DÉCOUVERTE</span></div>
      <div class="event-tabs" role="tablist" aria-label="Épreuves"><button data-event="dryland" class="event-tab is-selected">Parcours à sec</button><button data-event="propulsion" class="event-tab">Propulsion</button><button data-event="figures" class="event-tab">Figures</button></div>
      <div class="mode-switch" role="tablist" aria-label="Mode de consultation"><button class="mode-button is-selected" data-action="mode" data-mode="swimmer" role="tab">Nageur·euse</button><button class="mode-button" data-action="mode" data-mode="judge" role="tab">Juge</button></div>
      <p class="mode-note">Mode Nageur·euse · démonstration et préparation</p>
      <p class="event-description">Parcours au rythme rapide, avec transitions, éléments gymniques et positions de natation artistique.</p>
      <p class="outfit-note">Tenue : Legging noir et tee-shirt blanc, cheveux attachés</p>
      <div class="event-list" aria-label="Liste des tâches"></div>
      <div class="safety-note"><span>i</span><p>La démonstration est pédagogique. Les tâches avec Δ nécessitent l’œil d’un encadrant.</p></div>
      <div class="panel-footer"><span class="progress-status">Première consultation</span><span>FFN · janvier 2026</span></div>
    </aside>
    <section class="controls" aria-label="Contrôles de démonstration">
      <div class="timeline-wrap"><div class="timeline" aria-label="Avancement de la démonstration"><div class="timeline-progress"></div></div><div class="timeline-labels"><span>Début</span><span class="marker-current">1. Trépied</span><span class="time-value">00:00 / 00:44</span></div></div>
      <div class="control-row"><button class="primary-control" data-action="play">Lire</button><button class="secondary-control" data-action="reset">Revenir au début</button><div class="speed-group"><span>Vitesse</span><button class="speed-button" data-action="speed" data-speed="0.5">0,5×</button><button class="speed-button is-selected" data-action="speed" data-speed="1">1×</button><button class="speed-button" data-action="speed" data-speed="2">2×</button></div><button class="secondary-control guide-control" data-action="guides" aria-pressed="true">Repères visibles</button></div>
    </section>
  </main>`
}

boot().catch(error => {
  console.error(error)
  const ui = document.querySelector<HTMLElement>('#ui')
  if (ui) ui.innerHTML = `<div class="fatal">Impossible de charger la démonstration : ${String(error).replace(/[<>&]/g, '')}</div>`
})
