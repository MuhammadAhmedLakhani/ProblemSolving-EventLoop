// setTimeout(() => console.log("slow"), 100);                   // sync fast slow
// setTimeout(() => console.log("fast"), 10);
// console.log("sync");

// setTimeout(() => console.log("first"), 0);                       // now first second
// setTimeout(() => console.log("second"), 0);
// console.log("now");

// for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
// console.log("done");                                                // done 0 1 2

// const start = Date.now();
// setTimeout(() => console.log("timer ran after", Date.now() - start, "ms"), 10);
// while (Date.now() - start < 500) {}
// console.log("loop finished");                                            //loop finied timer run after

// setTimeout(() => {
//   console.log("outer");
//   setTimeout(() => console.log("inner"), 0);
// }, 0);
// setTimeout(() => console.log("second outer"), 0);                     //outer inner second outer


// const getNumber = () => {
//   let result;                                     
//   setTimeout(() => { result = 42; }, 0);
//   return result;
// };
// console.log(getNumber());                                 // undefined




