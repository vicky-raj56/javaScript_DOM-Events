// Manupulate in html with the help of javaScript
// Select the element
// selecting by tagname
// let heading = document.getElementsByTagName("h1");

// selecting by id and class
// const heading = document.getElementById("heading");
// heading.textContent = " i  am changing...";
// heading.style.backgroundColor = "pink";

// selecting by class  and class always return html collection it is look like array but it is not oroiginal array

// const show = document.getElementsByClassName("show");
// show[0].textContent = "I am chaning with the help of class";
// show[0].style.fontSize = "50px"

// agar main chahu to jitne bhi samme name class hoga uss sb pr apply kr skta hu loop k help se
// const show = document.getElementsByClassName("show");

// for (let i = 0; i < show.length; i++) {
//   show[i].style.backgroundColor = "red";
// }

// sabse fast and modern selector h querySelctor and querySelectorAll iss sare kuchh access kr skte bs cdd jaiasa atrribut likhna hog ajaise id(#) class (.) and baaki saare

//  querySelector kisi ek ko selsct krega same name h to first wala

// const heading = document.querySelector("#heading");
// heading.style.backgroundColor = "yellow";
// // heading.innerText = "hheheheh"
// heading.innerHTML = "<i> hello </i>"  //innerHTML pura html jaise code likh dega agr aise likhte h to iss liye hmlog textContent likhn ajyd prefor krte  h

// const heading = document.querySelectorAll("#heading"); // all wala nodelist return krta h ye bhi array ke form me return krta h but ye original array rnhi hota h
// heading[1].style.backgroundColor ="red"

// loop k help se sb pr apply kr skte h aur ha nodelist wala me forEaxh bhi sopport krta h sirf nodelist me hi forEach chlega html collection me forEach nhi chlega
// heading.forEach((element) => {
//   element.style.backgroundColor = "aqua";
// });

// const heading = document.querySelectorAll(".show");
// heading.forEach((element) => {
//   element.style.color = "green";
// });

// aur ham chahe to css me bhi direct likh skte h js file ko link krke jaise index.html me kiya h
// jaise aapne css me saare kuchh likhe aur aap chahahte h ki js se jariye kisi me css apply krna to aap kr skte h

// const p = document.querySelector("p");
// p.classList.add("show");
// p.classList.remove("show");
// p.classList.toggle("show"); // agr class h to remove krdega agr nhi h to add krdega

// ab hum log element create krna skte h js se aur usme text add kr skte h aur usse html me append kr skte h

const newElement = document.createElement("h2");
newElement.textContent = " i am created by js ";
const body = document.querySelector("body");
// body.append(newElement); //body ke end me add krdega
// body.prepend(newElement); //body ke start me add krdega

// aur hum log kisi bhi element ke andar add kr skte h
// const heading1 = document.querySelector("#heading");
// heading1.append(newElement); //heading1 ke end me add krdega
// heading1.prepend(newElement); //heading1 ke start me add krdega

// aur hum log kisi bhi element ke andar add kr skte h kisi specific position pr bhi add kr skte h
// const heading1 = document.querySelector("#heading");
// const spanElement = document.createElement("span");
// spanElement.textContent = " i am span ";
// heading1.insertBefore(spanElement, heading1.childNodes[1]); //yeh second position pr add krdega heading1 ke andar

// ab ul me li add krna h to kaise krenge
// sbse pahale ul ko select krna hoga phir uske under append krenge
// const ul = document.querySelector("ul");
// const li = document.createElement("li");
// li.textContent = "Sonpapadi";
// ul.append(li) // add last of the li
// ul.prepend(li) // add first of the li

// ab ham bich me bhi add kr skte h
// const li2 = document.createElement("li");
// li2.textContent = "Bhel";
// ul.insertBefore(li2, ul.childNodes[1]); //yeh second position pr add krdega ul ke andar
// ul.insertBefore(li2, ul.childNodes[3]); //yeh fourth position pr add krdega ul ke andar

// ab hum log element ko remove bhi kr skte h
// ul.remove(); // pura ul remove krdega
// li.remove(); // sirf last wala li remove krdega

// ab hum log element ko replace bhi kr skte h
// const ul = document.querySelector("ul");
// const newLi = document.createElement("li");
// newLi.textContent = "Rajma Chawal";
// const oldLi = ul.childNodes[1];
// ul.replaceChild(newLi, oldLi); // oldLi ko newLi se replace krdega

//ab ham chahe to ul se nhi pahael ay abbad me add kr skte h
// const ul = document.querySelector("ul");
// const li = document.createElement("li");
// li.textContent = "Masala Dosa";
// ul.before(li) // ul se pahle add krdega
// const li2 = document.createElement("li");
// li2.textContent = "Samosa";
// ul.after(li2) // ul ke baad add krdega

//ab ham khude se ul bana hoga html me  aur uss ul ke under kuchhh li add krenge with the help of loop and array

const ul = document.querySelector("#list");
const fruits = ["Apple", "Banana", "Orange", "Grapes", "Mango"];
for (let i = 0; i < fruits.length; i++) {
  const li = document.createElement("li");
  li.textContent = fruits[i];
  ul.append(li);
}

// fruits.forEach((fruit) => {
//   const li = document.createElement("li");
//   li.textContent = fruit;
//   ul.append(li);
// });

// print table using ol
const bodyy = document.querySelector("body");
const ol = document.querySelector("ol");
const ull = document.createElement("ul");
body.append(ull);
const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 1; i <= counts.length; i++) {
  const li = document.createElement("li");
  li.textContent = `5 x ${[i]} = ${5 * [i]}`;
  ull.append(li);
}

// lets try with forEach
const h3 = document.createElement("h3");
const p = document.createElement("p");
p.textContent = "...........Crarte a table using of forEach loop ...........";
h3.append(p);
bodyy.append(h3);

counts.forEach((num) => {
  const li = document.createElement("li");
  li.textContent = `3 x ${num} = ${3 * num}`;
  h3.append(li);
});

// print  5 times heart emoji

const h4 = document.createElement("h4");
const para = document.createElement("p");
para.textContent = "...........Print a Heart Emoji 5 Times ...........";
h4.append(para);
bodyy.append(h4);
for (let i = 0; i < 5; i++) {
  const p = document.createElement("p");
  p.textContent = "💖🌹😘💕🤞💕";
  h4.append(p);
}

// const p = document.createElement("p")
// bodyy.append(p)
// for(let i =1; i<=10; i++){
//       const li = document.createElement("li");
//       li.textContent = `2 x ${[i]} = ${2*[i]}`;
//       p.append(li)
// }
