const ul = document.querySelector('.header ul')
const hamburgerIcon = document.querySelector('.header .hamburger')

hamburgerIcon.addEventListener('click', () => {
  ul.classList.toggle('open')
})
