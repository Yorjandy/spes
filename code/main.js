//constantes usadas en el menu de navegacion de la pagina
const mobile_menu_btn = document.getElementById('mobile__menu__btn')
const mobile_navbar = document.getElementById('mobile__navbar')

//evento del menu de navegacion de la pagina
mobile_menu_btn.addEventListener('click', () => {
    mobile_navbar.classList.toggle('navbar--closed')
})

//constantes usadas en el carrucel de imagenes de la pagina
const btn__left = document.getElementById("carrucel__btn__left")
const btn__right = document.getElementById("carrucel__btn__right")

let carrucel__items__number = 3
let carrucel__items__counter = 1

btn__left.addEventListener("click", () => {
    const item__source = document.getElementById(`carrucel__item__${carrucel__items__counter}`)

    item__source.classList.remove("carrucel__item--active")

    carrucel__items__counter -= 1

    if (carrucel__items__counter <= 0){
        const item__target = document.getElementById(`carrucel__item__${carrucel__items__number}`)
        item__target.classList.add("carrucel__item--active")
        carrucel__items__counter = carrucel__items__number
    }
    else{
        const item__target = document.getElementById(`carrucel__item__${carrucel__items__counter}`)
        item__target.classList.add("carrucel__item--active")
    }
})

btn__right.addEventListener("click", () => {
    const item__source = document.getElementById(`carrucel__item__${carrucel__items__counter}`)

    item__source.classList.remove("carrucel__item--active")

    carrucel__items__counter += 1

    if (carrucel__items__counter > carrucel__items__number){
        carrucel__items__counter = 1
        const item__target = document.getElementById(`carrucel__item__${carrucel__items__counter}`)
        item__target.classList.add("carrucel__item--active")
    }
    else{
        const item__target = document.getElementById(`carrucel__item__${carrucel__items__counter}`)
        item__target.classList.add("carrucel__item--active")
    }
})
