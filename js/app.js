// const firstName = document.getElementById('first-name')
// const lastName = document.getElementById('last-name')
// const button = document.getElementById('btn')
// const greet= document.getElementById('greeting')

// // console.log(firstName )
// // console.log(lastName )
// // console.log(button )
// // console.log(greet)
// button.addEventListener('click', (e)=>{
//     // console.log('Hello')
//     // // console.log(e)
//     // console.log(firstName.value)
//     // console.log(lastName.value)

//     const sayHi = document.createElement('p')
//     sayHi.textContent = 'Hello' + ' ' +firstName.value + ' ' + lastName.value
//     sayHi.style.color = "blue"
//     greet.appendChild(sayHi)

// });

function checkPalindrome() {
      
      let text = document.getElementById("word").value;
      
      let lower = text.toLowerCase();

      let reversed = lower.split("").reverse().join("");

      if (lower === reversed) {
        document.getElementById("result").textContent = text + " is a palindrome!";
      } else {
        document.getElementById("result").textContent = text + " is not a palindrome.";
      }
    }