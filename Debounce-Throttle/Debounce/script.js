// Deboucing -> Debouncing ka mtlb huaa ki aap jitn aka delay denge utna der baad aap aapke actio ka reaction hoga ;jaise input koi value type krte h au use log krnege to utna hi baad show hoga yhi aap debounce ka use krte h  to aap jitn adelay dnge utna der baad o cod echalega to chalana chahate ho
const input = document.querySelector("input");

// function debounce(fnc, delay) {
//   let timer;
//   return function (...args) {
//     clearTimeout(timer);
//     timer = setTimeout(() => {
//       fnc(...args);
//     }, delay);
//   };
// }

// let detsFnc = function (dets) { //aap chaho to sidha as call back bhi ja skte ho
//   console.log(dets);
// };
// input.addEventListener("input", debounce(detsFnc, 1000));




function debounce(fnc, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fnc(...args);
    }, delay);
  };
}


input.addEventListener("input", debounce(function(dets){
  console.log("hiiii")
}, 1000));

