const state = {
  bank: [],
  odds: [],
  evens: []
}

const theDiv = document.querySelector('#app');

const createStructure = () => {
  const theH1 = document.createElement('h1');
  theH1.innerText = 'Odds and Events';
  const questionToUser = document.createElement('p');
  questionToUser.innerText = 'Add a number to the bank: '

  const theForm = document.createElement('form');
  // create user input box
  const theInput = document.createElement('input');
  theInput.setAttribute('id', 'user-input');
  // create 'Add number' button
  const addNumberButton = document.createElement('input');
  addNumberButton.setAttribute('type', 'submit');
  addNumberButton.setAttribute('value', 'Add number');
  // create 'Sort 1' button
  const sortOne = document.createElement('button');
  sortOne.setAttribute('id', 'sort-one');
  sortOne.setAttribute('type', 'button');
  sortOne.innerText = 'Sort 1';
  // create 'Sort All' button
  const sortAll = document.createElement('button');
  sortAll.setAttribute('id', 'sort-all');
  sortAll.setAttribute('type', 'button');
  sortAll.innerText = 'Sort All';

  const bankHeader = document.createElement('h2');
  bankHeader.innerText = 'Bank';
  const bankSection = document.createElement('section');
  bankSection.setAttribute('id', 'bank-section');
  const oddsHeader = document.createElement('h2');
  oddsHeader.innerText = 'Odds';
  const oddsSection = document.createElement('section');
  oddsSection.setAttribute('id', 'odds-section');
  const evensHeader = document.createElement('h2');
  evensHeader.innerText = 'Evens';
  const evensSection = document.createElement('section');
  evensSection.setAttribute('id', 'evens-section');

  // add the elements to the page
  theForm.append(questionToUser);
  theForm.append(theInput);
  theForm.append(addNumberButton);
  theForm.append(sortOne);
  theForm.append(sortAll);

  theDiv.append(theH1);
  theDiv.append(theForm);
  theDiv.append(bankHeader);
  theDiv.append(bankSection);
  theDiv.append(oddsHeader);
  theDiv.append(oddsSection);
  theDiv.append(evensHeader);
  theDiv.append(evensSection);
}

const renderSection = (section, numArr) => {
  const theSection = document.querySelector(section);
  theSection.innerHTML = '';
  numArr.forEach((element) => {
    const newP = document.createElement('p');
    newP.innerText = element;
    theSection.append(newP);
  });
}

const addNumber = (event) => {
  event.preventDefault();
  const input = document.querySelector('#user-input');
  const userNumber = input.value;
  console.log("ballgame", isNaN(Number(userNumber)));
  if((userNumber.length < 1) || isNaN(Number(userNumber))) {
    input.value = '';
    return undefined;
  }

  // Adjust state
  state.bank.push(userNumber);
  console.log(state.bank);

  // clear the input box
  input.value = '';

  // Update the UI
  renderSection('#bank-section', state.bank);
}

const sortOne = (event) => {
  if(state.bank.length < 1) {
    return undefined;
  }
  const theNum = state.bank.shift();
  console.log(theNum);

  // Adjust state
  if(Math.abs(theNum) % 2 === 0) {
    state.evens.push(theNum);
  } else {
    state.odds.push(theNum);
  }

  // Update the UI
  renderSection('#bank-section', state.bank);
  renderSection('#evens-section', state.evens);
  renderSection('#odds-section', state.odds);
  console.log('bank: ', state.bank);
  console.log('evens: ', state.evens);
  console.log('odds: ', state.odds);
}

const sortAll = (event) => {
  while(state.bank.length > 0) {
    sortOne(event);
  }
}

// Populate the DOM
createStructure();

// Grab the button elements
const theForm = document.querySelector('form');
const sortOneButton = document.querySelector('#sort-one');
const sortAllButton = document.querySelector('#sort-all');

// Listen for user interaction
theForm.addEventListener('submit', addNumber);
sortOneButton.addEventListener('click', sortOne);
sortAllButton.addEventListener('click', sortAll);
