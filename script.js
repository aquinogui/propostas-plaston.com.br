const menuToggle = document.getElementById("menuToggle")
const mobileMenu = document.getElementById("mobileMenu")
const mobileMenuBg = document.getElementById("mobileMenuBg")

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden")
  mobileMenuBg.classList.toggle("hidden")
  menuToggle.classList.toggle("rotate-90")
})

mobileMenuBg.addEventListener("click", () => {
  mobileMenu.classList.add("hidden")
  mobileMenuBg.classList.add("hidden")
  menuToggle.classList.remove("rotate-90")
})

// Close mobile menu when clicking a link
document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden")
    mobileMenuBg.classList.add("hidden")
    menuToggle.classList.remove("rotate-90")
  })
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#") {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }
  })
})

const nav = document.querySelector("nav")
let lastScrollTop = 0

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY

  if (scrollTop > 100) {
    nav.classList.add("shadow-lg")
    nav.style.backdropFilter = "blur(12px)"
  } else {
    nav.classList.remove("shadow-lg")
    nav.style.backdropFilter = "blur(6px)"
  }

  lastScrollTop = scrollTop
})

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in")
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe sections for animation
document.querySelectorAll("section").forEach((section) => {
  observer.observe(section)
})

const form = document.querySelector("form")
if (form) {
  const inputs = form.querySelectorAll("input, select, textarea")

  // Add input validation visual feedback
  inputs.forEach((input) => {
    input.addEventListener("blur", () => {
      if (input.value.trim()) {
        input.classList.add("ring-2", "ring-green-500/20")
        input.classList.remove("ring-red-500/20")
      }
    })

    input.addEventListener("focus", () => {
      input.classList.remove("ring-green-500/20", "ring-red-500/20")
    })
  })

  form.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const subject = document.getElementById("subject").value
    const message = document.getElementById("message").value.trim()

    if (!name) {
      showFormError("Por favor, informe seu nome")
      return
    }

    if (!email || !isValidEmail(email)) {
      showFormError("Por favor, informe um e-mail válido")
      return
    }

    if (!message) {
      showFormError("Por favor, escreva uma mensagem")
      return
    }

    // Log form data
    console.log("[v0] Form data:", { name, email, subject, message })

    // Show success message
    showFormSuccess("Mensagem enviada com sucesso! Entraremos em contato em breve.")

    // Reset form
    form.reset()
    inputs.forEach((input) => {
      input.classList.remove("ring-green-500/20")
    })
  })
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function showFormError(message) {
  const errorDiv = document.createElement("div")
  errorDiv.className = "fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse z-50"
  errorDiv.textContent = message
  document.body.appendChild(errorDiv)

  setTimeout(() => {
    errorDiv.style.opacity = "0"
    errorDiv.style.transition = "opacity 0.3s"
    setTimeout(() => errorDiv.remove(), 300)
  }, 3000)
}

function showFormSuccess(message) {
  const successDiv = document.createElement("div")
  successDiv.className =
    "fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce"
  successDiv.textContent = message
  document.body.appendChild(successDiv)

  setTimeout(() => {
    successDiv.style.opacity = "0"
    successDiv.style.transition = "opacity 0.3s"
    setTimeout(() => successDiv.remove(), 300)
  }, 4000)
}

document.querySelectorAll(".product-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px)"
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)"
  })
})

const benefitItems = document.querySelectorAll(".benefit-item")
benefitItems.forEach((item, index) => {
  item.style.animationDelay = `${index * 0.1}s`
  observer.observe(item)
})

// Add animation to elements on load
window.addEventListener("load", () => {
  document.querySelectorAll(".fade-in").forEach((el, index) => {
    el.style.animationDelay = `${index * 0.1}s`
  })

  // Removido efeito de parallax que causava problemas de posicionamento
  const heroImages = document.querySelectorAll(".hover-lift")
  if (heroImages.length > 0) {
    // Mantendo apenas o efeito hover sem animação de scroll
  }
})

function animateCounters() {
  document.querySelectorAll(".stat-card").forEach((card) => {
    const element = card.querySelector(".text-2xl")
    if (element) {
      element.classList.add("transition-all", "duration-1000")
    }
  })
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector(".stat-card")
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters()
        statsObserver.unobserve(entry.target)
      }
    })
  })
  statsObserver.observe(statsSection)
}
