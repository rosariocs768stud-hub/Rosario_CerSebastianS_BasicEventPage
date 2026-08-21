const pageContainer = document.querySelector('#pageContainer');
const mainHeading = document.querySelector('#mainHeading');
const nameInput = document.querySelector('#nameInput');
const greetingButton = document.querySelector('#greetingButton');
const backgroundButton = document.querySelector('#backgroundButton');
const resetButton = document.querySelector('#resetButton');
const messageArea = document.querySelector('#messageArea');

const initialHeadingText = mainHeading.textContent;

console.log('Script loaded successfully and DOM elements selected.');

function handleGreetingClick() {
  const enteredName = nameInput.value.trim();

  if (enteredName === '') {
    messageArea.textContent = 'Please enter a name first!';
  } else {
    mainHeading.textContent = `Hello, ${enteredName}!`;
    messageArea.textContent = 'Greeting displayed successfully.';
  }

  console.log(`Greeting button clicked. Input value: "${enteredName}"`);
}

function handleBackgroundClick() {
  const hue = Math.floor(Math.random() * 360);
  const randomColor = `hsl(${hue}, 70%, 85%)`;

  document.body.style.backgroundColor = randomColor;
  messageArea.textContent = `Background color changed! (${randomColor})`;

  console.log(`Background changed to: ${randomColor}`);
}

function handleResetClick() {
  mainHeading.textContent = initialHeadingText;
  nameInput.value = '';
  document.body.style.backgroundColor = '#f4f6f8';
  messageArea.textContent = '';

  console.log('Webpage reset to its initial state.');
}

function handleInputChange(event) {
  const currentText = event.target.value;

  if (currentText.length > 0) {
    messageArea.textContent = `You are typing: ${currentText}`;
  } else {
    messageArea.textContent = '';
  }

  console.log(`Current input text: "${currentText}"`);
}

function handleButtonMouseOver(event) {
  const buttonId = event.target.id;
  let buttonLabel = 'a button';

  if (buttonId === 'greetingButton') {
    buttonLabel = 'the greeting button';
  } else if (buttonId === 'backgroundButton') {
    buttonLabel = 'the background button';
  } else if (buttonId === 'resetButton') {
    buttonLabel = 'the reset button';
  }

  console.log(`The mouse is over ${buttonLabel}.`);
}

greetingButton.addEventListener('click', handleGreetingClick);
backgroundButton.addEventListener('click', handleBackgroundClick);
resetButton.addEventListener('click', handleResetClick);
nameInput.addEventListener('input', handleInputChange);

greetingButton.addEventListener('mouseover', handleButtonMouseOver);
backgroundButton.addEventListener('mouseover', handleButtonMouseOver);
resetButton.addEventListener('mouseover', handleButtonMouseOver);