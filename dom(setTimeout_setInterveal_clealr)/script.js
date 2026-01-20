// setTime out : setTimeout ye wala sirf ek baar chalata h jitne der ka app delay denge utna der baad ek hi baar chalega aur ye ek callback leta h aur aur time (1sec = 1000ms)

// setTimeout(() => {
//   console.log("hii i'm setTimeout");
// }, 3000);

//  clearTimeout : clearTimeout ka mtlb huaa agar aap code nhi chalan chahate hto aap yewala  cleartimeout likh skte h bs isee setimeout ka paas krna hoga

// const clear = setTimeout(()=>{
//       console.log("hjiiiii")
// },3000)

// clearTimeout(clear) // ab ye setTimeout wala code nhi chalega

// setInterval : ye wala baar bar chlata h jitna der ka aap delay denge utna antral pe chjalata h rahega jab aap sotp nhi kr dete h

// setInterval(()=>{
//       console.log("hiiioioo")
// },2000)  //ye code har 2 sec. ke baad chalaga continue jab tk aap stop na kr de

// Q. print counter 10 to 0  with help of setInterval
// let count = 10;
// let interval = setInterval(() => {
//   // console.log(count)  // they log continue - tak aajeya jab tk aap stop na kre
//   if (count > 0) {
//     console.log(count);
//     count--;
//   } else {
//     clearInterval(interval);
//   }
// }, 1000);

// clearInterval(interval); //agar aap ise yaha clearInterval gatate h to code kabbhi chalega hi nhi setInterval q ki chalane se pahale hi ye clear kr deraha 


 