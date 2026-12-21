var theme_switch = document.getElementById("switchCheckDefault");

var background_elements = [".accordion-body", ".accordion-button", ".card-body"]
var text_elements = ["h1", "h2", "h5", "#name-span", "#navbar-small-span", "p", "li", "hr"]

function change_theme()
{
    if (localStorage.getItem("themeOption")) {
        if (localStorage.getItem("themeOption") == 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.body.style.backgroundColor = '#1F1812';
            document.querySelectorAll(".btn-primary").forEach(selected_element => selected_element.style.backgroundColor = '#1F1812')
            document.querySelectorAll(".alert-primary").forEach(selected_element => selected_element.style.backgroundColor = '#1F1812')
            background_elements.forEach(element => {
                document.querySelectorAll(element).forEach(selected_element => selected_element.style.backgroundColor = '#1F1812');
            })
            text_elements.forEach(element => {
                document.querySelectorAll(element).forEach(selected_element => selected_element.style.color = "#FFFFFF")
            })
            theme_switch.checked = true
        }
        else {
            document.documentElement.removeAttribute('data-theme');
            document.body.style.backgroundColor = '#FAF6F0'
            document.querySelectorAll(".btn-primary").forEach(selected_element => selected_element.style.backgroundColor = '')
            document.querySelectorAll(".alert-primary").forEach(selected_element => selected_element.style.backgroundColor = '')
            background_elements.forEach(element => {
                document.querySelectorAll(element).forEach(selected_element => selected_element.style.backgroundColor = '#FAF6F0');
            })
            text_elements.forEach(element => {
                document.querySelectorAll(element).forEach(selected_element => selected_element.style.color = "#000000")
            })
            theme_switch.checked = false
        } 
    }
}

document.addEventListener("DOMContentLoaded", (event) => {
    change_theme()
})

document.getElementById("navbar-close-button").addEventListener("click", (button) => {
    var small_navbar_div = document.getElementById("navbar-small");
    if (small_navbar_div.checkVisibility() == true) {
        document.getElementById("navbar-small").setAttribute("style", "display: none !important");
    }
})

document.getElementById("navbar-open-button").addEventListener("click", (button) => {
    var small_navbar_div = document.getElementById("navbar-small");
    if (small_navbar_div.checkVisibility() == false) {
        document.getElementById("navbar-small").setAttribute("style", "display: block !important");
    }
})

theme_switch.addEventListener('change', function() {
    theme_switch.checked ? localStorage.setItem("themeOption", "dark") : localStorage.setItem("themeOption", "white");
    change_theme();
    console.log(localStorage.getItem("themeOption"))
})