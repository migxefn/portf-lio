window.toggleTheme = function () {
  const body = document.body
  const theme = body.getAttribute("data-theme") === "dark" ? "light" : "dark"

  body.setAttribute("data-theme", theme)
  localStorage.setItem("theme", theme)
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme) {
    document.body.setAttribute("data-theme", savedTheme)
  }
})
