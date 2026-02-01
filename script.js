const inputNum = document.querySelector('#guess-input')
const guessBtn = document.querySelector('#guess-btn')
const feedBack = document.querySelector('#feedback')
const numAttempts = document.querySelector('#attempts')
const remainingAttempts = document.querySelector('#remaining')
const guessList = document.querySelector('#guesses-list')
const resetBtn = document.querySelector('#reset-btn')
let secretNumber = Math.floor(Math.random() * 100) + 1
let maxAttempt = 10
let attemptUsed = 0
let previousGuesses = []

guessBtn.addEventListener('click', function(){
  const guessValue = inputNum.value
  const guess = Number(guessValue)

  if(guessValue === ''){
    feedBack.textContent = 'Please enter a number'
    return
  }

  if (guess < 1 || guess > 100) {
    feedBack.textContent = 'Number must be between 1 and 100'
    return
  }

  if (isNaN(guess)) {
  feedBack.textContent = 'Please enter a valid number'
  return
  }

  if (previousGuesses.includes(guess)) {
    feedBack.textContent = 'You already guessed that number'
    return
  }

  previousGuesses.push(guess)
  attemptUsed++
  maxAttempt--

  numAttempts.textContent = attemptUsed
  remainingAttempts.textContent = maxAttempt
  guessList.textContent = previousGuesses.join(', ')
  feedBack.classList.remove('too-high', 'too-low', 'correct')

  if(guess > secretNumber){
    feedBack.textContent = 'Too high!'
    feedBack.classList.add('too-high')
  } else if(guess < secretNumber){
    feedBack.textContent = 'Too Low!'
    feedBack.classList.add('too-low')
  } else {
    feedBack.textContent = 'Correct'
    feedBack.classList.add('correct')
    guessBtn.disabled = true
    inputNum.disabled = true
    return
  }

  if (maxAttempt <= 0){
    feedBack.textContent = `You lost! Number was ${secretNumber}`
    guessBtn.disabled = true
    inputNum.disabled = true
  }

  inputNum.value = ''
})

resetBtn.addEventListener('click', function(){
  maxAttempt = 10
  attemptUsed = 0
  previousGuesses = []
  numAttempts.textContent = 0
  remainingAttempts.textContent = 10
  guessList.textContent = '-'
  feedBack.textContent = 'Make your first guess!'
  inputNum.value = ''
  secretNumber = Math.floor(Math.random() * 100) + 1
  guessBtn.disabled = false
  inputNum.disabled = false
})