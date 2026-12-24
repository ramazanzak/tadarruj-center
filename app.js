if (document.querySelector('#picker')) {
  const picker = document.querySelector('#picker')
  const levelStep = document.querySelector('#step-level')
  const goalStep = document.querySelector('#step-goal')
  const next = document.querySelector('#next')
  const back = document.querySelector('#back')
  const result = document.querySelector('#result')
  const initialLabel = next.textContent
  function showStep(step) {
    levelStep.hidden = step !== levelStep
    goalStep.hidden = step !== goalStep
    levelStep.disabled = levelStep.hidden
    goalStep.disabled = goalStep.hidden
    next.hidden = !step
    next.textContent = step === levelStep ? initialLabel : 'Показать курс'
    back.hidden = step === levelStep
    back.textContent = step ? 'Назад' : 'Пройти заново'
    result.hidden = Boolean(step)
  }
  showStep(levelStep)
  picker.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!levelStep.hidden && picker.elements.level.value === 'reading') {
      showStep(goalStep)
      goalStep.querySelector('input').focus()
      return
    }
    const course = !levelStep.hidden
      ? 'Чтение с нуля'
      : { correct: 'Тасхих', rules: 'Таджвид' }[picker.elements.goal.value]
    if (!course) {
      goalStep.querySelector('input').focus()
      return
    }
    const title = result.querySelector('strong')
    title.textContent = 'Вам подойдёт «' + course + '»'
    result.querySelector('p').textContent = {
      'Чтение с нуля': 'Вы начнёте с арабских букв по методичке Tadarruj.',
      'Тасхих': 'Вы уже читаете и хотите поработать над ошибками.',
      'Таджвид': 'Вы уже читаете и хотите освоить правила таджвида.'
    }[course]
    const {who, mode} = picker.elements
    function updateDraft() {
      const child = who.selectedIndex === 1
      mode.disabled = child
      if (child) mode.selectedIndex = 1

      const message = `Здравствуйте! Интересует курс «${course}». ${who.value}. Формат занятий — ${mode.value.toLowerCase()}. Подскажите, пожалуйста, стоимость и расписание.`
      result.querySelector('a').href = 'https://t.me/tadarruj_manager?text=' + encodeURIComponent(message)
    }
    result.onchange = updateDraft
    updateDraft()
    showStep(null)
    title.focus()
  })
  back.addEventListener('click', () => {
    if (!result.hidden) picker.reset()
    showStep(levelStep)
    levelStep.querySelector('input:checked, input').focus()
  })
}

const revealItems = document.querySelectorAll('.features li, .section-head, .courses article, .plans article, #fees > p, .learning-section h2, .learning-card, .workbooks-heading, .workbook-card, .picker-panel, .contact > *, footer .bar')
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('scroll-visible')
        observer.unobserve(entry.target)
      }
    }
  })
  for (const item of revealItems) {
    item.classList.add('scroll-reveal')
    observer.observe(item)
  }
}


const siteHeader = document.querySelector('.site-header')
function updateHeader() {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 20)
}
window.addEventListener('scroll', updateHeader, { passive: true })
updateHeader()

const menuToggle = document.querySelector('.menu-toggle')
const siteNav = document.querySelector('#site-nav')

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open))
  siteHeader.classList.toggle('menu-open', open)
  menuToggle.querySelector('.menu-label').textContent = open ? 'Закрыть' : 'Меню'
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(!siteHeader.classList.contains('menu-open'))
})
siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false)
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteHeader.classList.contains('menu-open')) {
    setMenuOpen(false)
    menuToggle.focus()
  }
})
matchMedia('(max-width: 960px)').addEventListener('change', () => setMenuOpen(false))

document.addEventListener('click', (event) => {
  if (siteHeader.classList.contains('menu-open') &&
      !siteNav.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenuOpen(false)
  }
})

const workbookViewer = document.querySelector('.workbooks-viewer')
if (workbookViewer) {
  for (const preview of document.querySelectorAll('.workbooks-preview')) {
    const title = preview.closest('.workbook-card').querySelector('h3').textContent
    preview.querySelector('.cover-lettering strong').textContent = title
    preview.addEventListener('click', () => {
      const cover = preview.querySelector('img')
      const enlarged = workbookViewer.querySelector('img')
      enlarged.src = cover.src
      enlarged.alt = cover.alt
      workbookViewer.querySelector('#workbook-title').textContent = title
      workbookViewer.querySelector('.cover-lettering strong').textContent = title
      workbookViewer.showModal()
    })
  }
  workbookViewer.addEventListener('click', (event) => {
    if (event.target === workbookViewer) workbookViewer.close()
  })
}
