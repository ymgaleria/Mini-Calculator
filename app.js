const zero = document.querySelector('#zero');
const one = document.querySelector('#one');
const two = document.querySelector('#two');
const three = document.querySelector('#three');
const four = document.querySelector('#four');
const five = document.querySelector('#five');
const six = document.querySelector('#six');
const seven = document.querySelector('#seven');
const eight = document.querySelector('#eight');
const nine = document.querySelector('#nine');
// const numArr = [zero, one, two, three, four, five, six, seven, eight, nine]

one.addEventListener('click', () => {
    screen.textContent = `${one.textContent}`;
});

// for (let i = 0; i < 10; i++) {
//     numArr[i].addEventListener('click', () => alert(`You clicked ${numArr[i].textContet}`));
//     console.log(numArr[i]);
// }