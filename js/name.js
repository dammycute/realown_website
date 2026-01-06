const hamburger = document.getElementById('ham')
    navUl = document.querySelector('.nav-ctn')


hamburger.onclick = () => {
    navUl.classList.toggle("nav-con")
}