let h = document.querySelector("h1")
h.textContent = 'Hello Woreld'


let div = document.querySelector('div')
let p = document.createElement("p")
p.textContent = 'JS'
div.appendChild(p)


div.className = 'myclass'
div.id = 'myID'
let a = document.createElement("a")
let img = document.createElement("img")
a.textContent = 'Home'
a.href =''
img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRmRoaiUu8Yxk9SXaTBzhks9eWWz_uo2wQWw&s"
div.append(a,img)

let newdiv = document.getElementById('newdiv')
let p1 = document.createElement("p")
let p2 = document.createElement("p")
let p3 = document.createElement("p")
let p4 = document.createElement("p")

p1.textContent = '1'
p2.textContent = '2'
p3.textContent = '3'
p4.textContent = '4'


p1.style.backgroundColor = 'black'
p1.style.color = 'red'
p2.style.backgroundColor = 'green'
p2.style.color = 'white'
p3.style.backgroundColor = 'black'
p3.style.color = 'red'
p4.style.backgroundColor = 'green'
p4.style.color = 'white'

div.append(p1,p2,p3,p4)








