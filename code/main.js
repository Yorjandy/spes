const mobile_menu_btn = document.getElementById('mobile__menu__btn')
const mobile_navbar = document.getElementById('mobile__navbar')

mobile_menu_btn.addEventListener('click', () => {
    mobile_navbar.classList.toggle('navbar--closed')
})