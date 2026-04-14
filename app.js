// DOM - Document Object Model

//HTML elementlariga ulanish

//HTML tag lariga ulanish
const title_with_html_tags = document.getElementsByTagName('2')
// console.log(title_with_html_tags);

// HTML tag lariga class yordamida ulanish
const title_with_html_class = document.getElementsByClassName('title')
// console.log(title_with_html_tags);

// HTML tag lariga ID yordamida ulanish
const title_with_ID = document.getElementById("myTitle")
console.log(title_with_ID);

//querySelector - querySelectorAll

const titles = document.querySelector("#title")
// console.log(titles);

//JS da HTML teglarini yasash

const text = document.createElement("p")
//creatElemnet - js da html taglarini yasab beradi
text.textContent = `bu text js faylidan qo'shildi`
//textContent - html teglariga element qo'shadi
const body = document.querySelector('body')
body.appendChild(text)
//appendChild - html taglari ichiga boshqa bir html taglarini joylashtirish

//JS da html elementlariga style qo'shish
const secondTitle = document.querySelector('#secondTitle')
secondTitle.style.color = 'red';
secondTitle.style.fontsize = '16px';
secondTitle.style.textAlign = "centr";
secondTitle.style.fontFamily = 'system-ui'


