// setTimeout(() => console.log("slow"), 100);                   // sync fast slow
// setTimeout(() => console.log("fast"), 10);
// console.log("sync");

// setTimeout(() => console.log("first"), 0);                       // now first second
// setTimeout(() => console.log("second"), 0);
// console.log("now");

// for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
// console.log("done");                                                // done 0 1 2

// const start = Date.now();
// setInterval(() => console.log("timer ran after", Date.now() - start, "ms"), 10);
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



// ========================== Build: Event Loop Lab (about 45 minutes) ==============================

// A page where you can see the kitchen. It has three parts:

// #ticker: a number that goes up by 1 every 100 ms (setInterval).
// #block: a button that freezes the page for 3 seconds with a busy loop.
// #chunks: a button that does the same 3 seconds of work, but split into
//  small pieces, so the ticker never freezes.




// Think first (fill in the right column):

// Situation	                                                             What does the ticker do?
// During the 3-second block	
// Right after the block ends: does it catch up on the missed ticks?	
// During the chunked work	
// You click #chunks twice quickly	
// Total real time for chunked work vs blocking work


// Stages:

// The ticker alone, running and visible.
// #block: a click holds the cook for 3 seconds. Watch what happens to the page itself,
//  such as text selection or hover.
// #chunks: work in pieces of about 50 ms. Each piece does its share,
//  and then hands the cook back by scheduling the next piece with setTimeout.
//  Count the 3 seconds by real time, not by the number of pieces.
// A status line that says idle or working, with a guard
//  so a second click can't start a second run.

// /geting ticker

const ticker = document.querySelector("#ticker");


// let count = 0;
// setInterval(() => {
//     count = count + 1;
//     ticker.textContent = count;
// }, 100)


// Stage 2: The block button

// When you click Block 3 seconds, run a wait(3000) (the busy-wait from my last message). 
// It does nothing useful: it just keeps the cook's hands full for 3 seconds.

// What you should see, while the 3 seconds pass:

// The number stops moving. The timer rang, but its ticket is stuck on the rail,
//  because the cook is busy.
// The whole page feels frozen. Try to select some text, or hover over a button. 
// Nothing responds, because those things also need the cook.
// When the 3 seconds end, the number starts moving again.
//  Notice where it resumes: it doesn't jump ahead to catch up. 
// It continues from where it was.


//setting click Event
let time = 3000;

const blockTimer = document.querySelector("#block");
blockTimer.addEventListener("click", () => {
    let start = Date.now();
    console.log("click initited");
    while (Date.now() - start < time) { };
}
)


// Stage 3: The chunks button

// The same 3 seconds of work, but in small bites so the ticker never freezes.

// The idea: instead of one big 3000 ms chunk, work for about 50 ms,
//  then stop, and schedule "continue" with setTimeout(..., 0). 
// Stopping means the cook's hands are empty for a moment, 
// so the cook can take the next ticket, and the ticker gets its turn. 
// Then the next bite starts, and so on, until 3 seconds of real time have passed.
// let time = 3000;

// const chunks = document.querySelector("#chunks");

// const chunk = () => {
//     let chuckTime = 150;
//     let done = 0;
//     const step = () => {
//         let startTime = Date.now();
//         console.log("running")
//         while (done < time && Date.now() - startTime < chuckTime) {
//             console.log("inside while")
//             done += 50;
//             while(Date.now() - startTime < 50)
//             console.log("done", done)
//         }
//         if (done < time) {
//             console.log("consition passed")
//             setTimeout(step, 0);
//         }
//     }
//     step()
// }
// // chunks.addEventListener("click", chunk);


//AI slop


// const chunks = document.querySelector("#chunks");

// const chunk = () => {
//     const totalTime = 3000;
//     const chunkTime = 50;
//     const overallStart = Date.now();

//     const step = () => {
//         const chunkStart = Date.now();

//         while (Date.now() - chunkStart < chunkTime &&
//                Date.now() - overallStart < totalTime) {
//             // Perform a small portion of actual work here.
//         }

//         if (Date.now() - overallStart < totalTime) {
//                 setTimeout(step, 0);
//         } else {
//             console.log("Work completed");
//         }
//     };

//     step();
// };
// chunks.addEventListener("click", chunk);
// console.log("here")
// // const ticker = () => Number(document.querySelector("#ticker").textContent);
// console.log("here")
// // const t0 = ticker();
// document.querySelector("#chunks").click();
// setTimeout(() => console.log("ticks during chunks:", ticker() - t0), 3500);


// ---------------------- Simpler Version (stage 3 )  ---------------------------------
let button = document.querySelector("#chunks");
let statusInfo = document.querySelector("#status");

//limiting event proedure
let workingStatus = false;

let startedAt = 0;

const startRun = () => {

    if (workingStatus) return
    statusInfo.textContent = "working"
    workingStatus = true;
    startedAt = Date.now();
    step();
};

const step = () => {
    
    const sliceStart = Date.now();
    while (Date.now() - sliceStart < 50) { }
    if (Date.now() - startedAt < 3000) setTimeout(step, 0);
    else {
        console.log("finished after", Date.now() - startedAt, "ms")
        statusInfo.textContent = "idle";
        workingStatus = false;
    };
};

button.addEventListener("click", startRun);

//================================================================================================================

// Here are the Stage 4 requirements in plain terms, with the page elements named:
//  #ticker, #chunks, #block, and #status.

// Requirements
// #	Requirement	                                        How to check
// R1	When the page loads, #status shows idle.	        Reload and read it.
// R2	Clicking #chunks when nothing is running
// sets #status to working and starts
//  one run of about 3 seconds of work,
//  in slices of about 50 ms, measured by the real clock.
// 	                                                        Click, and read the status right away.
// R3	When that run finishes, #status goes back to idle.	Wait about 3.5 seconds, and read it.
// R4	Clicking #chunks while a run is already in progress does nothing: no second run starts,
//  the status doesn't change, and the first run's length isn't affected.
// Click twice quickly, and count how many runs finish.
// R5	After a run finishes, clicking #chunks again starts a full new run, which also takes about 3 seconds.
// Click again after R3.
// R6	#ticker keeps increasing during the whole chunked run.	Compare the ticker value before and after.
// R7	No errors in the console, and no leftover debug logs inside the slices.	Check the console.
// What the guard is

// A true/false variable, declared outside your functions so it keeps its value between clicks.
//  It's false when nothing is running. The click handler for #chunks checks it first: if it's true,
//  the handler stops immediately. Otherwise,
//  the handler sets it to true, sets the status to working,
//  and starts the run. When the run finishes
// (the branch of your slice function that stops scheduling more slices),
//  set the variable back to false and the status to idle.
//  You already used this pattern in the password Show/Hide button.

// Three decisions to write down as comments, before coding
// What does #block do while a chunked run is in progress?
// Either it ignores the click (using the same variable), or it runs anyway.
// If it runs anyway, the chunked run's elapsed time keeps counting during the freeze,
//  so the chunked run will end sooner than expected.
//  I'd share the variable and ignore it, so there's only one "something is running" state.
// Should clicking #block also set the status to working? Try it and watch what you see.
// Browsers only repaint the page after the current code finishes, so the text changes in memory,
//  but the screen can't update until the 3-second loop is over. Write down what you observe,
//  and what that means for showing a status during blocking code.
// What happens if the user clicks #chunks during a #block run?
//  The browser can't process the click until the block finishes,
// so it handles the click afterwards. Decide whether that's acceptable,
//  and write down what you see.



// Order of work
// Add #status to the page, showing idle.
// Add the variable and the check at the top of the #chunks click handler.
// Set the status to working and the variable to true at the start of a run.
// Set them back at the end of a run.
// Test R4 and R5 before anything else, because they are the ones that fail most often.


