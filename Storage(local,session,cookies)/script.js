// LocalStorage ->  localStorage hamesha aapke browser me data store krta h aur khud se isme sa data dalete nhi hota h chahe aap tab band krdo ya browser hi hata do phir bhi rhega  jab tak aap khhud se manulay delete na do
// 1. loclaStorage.setItem  //ye store aur update krte h
// 1. loclaStorage.getItem // ye data fetch krth h storage se
// 1. loclaStorage.removeItem // ye data delete krta h

// sessionTorage ->  isme data kab tak rhega jab tk aap tab ya browser na bnd jais eha taba hatao data khud hi hat jayega;

// cookies -> agar hame kahi ye bhi browser me hi data h store krta h storage me propeirtes cookie me less data store krte h

// localStorage ;
// localStorage.setItem("name", "vicky");
// localStorage.setItem("age", 20);

// // getadata
// const data = localStorage.getItem("name","age")
// // console.log(data)

// // delete
// localStorage.removeItem("name")

// clear all deta
// localStorage.clear()



// session same code as localStorage;

// sessionStorage.setItem("name","vicky")
// sessionStorage.setItem("age","20")
// sessionStorage.getItem("age")
// sessionStorage.removeItem("name")
// sessionStorage.clear()

// cookie

// document.cookie = "name =vicky"
// document.cookie = "age =20"


// aap localStorage me string ke alawa kuchh aur store nhi kr skteh  jais array obg etc.. age aapko ye sb store krna h to aapko JSON.Stringfy use krte h 
localStorage.setItem("items" ,JSON.stringify(["apple","mango","banana"]));
// ye "imets" : '["apple","mango","banana"]' ; aise store hoga ab ; 
// agr aap getItem krnge to string hi aayega aaray nhi apko isko wapas lane ke liye phir aapko parse krna hoga 

 const data = JSON.parse(localStorage.getItem("items"))
//  console.log(data)
//  
