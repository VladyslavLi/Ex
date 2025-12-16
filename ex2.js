let a =document.querySelector('a')
a.className = 'classA'
console.log(a)

let img =document.querySelector('img')
img.className = 'classIMG'
console.log(img)

let div =document.querySelectorAll('div')
div.className = 'classDIV1' 
console.log(div)

let p =document.querySelectorAll('p')
p.className = 'pClass' 
p.forEach((el) => console.log(el))

div.forEach(div=> {
    div.style.width = '150px'
    div.style.height = '150px'
    div.style.backgroundColor = 'green'
});

p.forEach(p=> {
    p.style.color = 'red'
});

img.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnPe1CjXNU0Ls8DedNuOtZXOvEvSyQq75ttQ&s'

img.style.borderRadius = '50%'
img.style.border = '5px , solid  , green'



