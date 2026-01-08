'use strict';
console.log('This game was made by Arnav')
let scoreRight = 0;
let scoreWrong = 0;
let question;
let previous;
const words = [];
const warn = document.querySelector('.b')
const warn2 = document.querySelector('.g')

document.querySelector('.f').addEventListener('click', function(e){
  e.preventDefault()
  let stop = false;
  let falseAlarm = true;
  if(document.querySelector('.m').value.trim() === '' || document.querySelector('.l').value.trim() === ''){
      stop = true;
      warn.classList.remove('hide')
      return
  }

if(stop === false){
    document.querySelector('.mv').classList.add('hide')
    words.push([`${document.querySelector('.m').value.toLowerCase()}`,`${document.querySelector('.l').value.toLowerCase()}`])
    document.querySelector('.list-words').insertAdjacentHTML('beforeend', `<li class='li-word'>Spanish: ${document.querySelector('.m').value.toLowerCase()} | English: ${document.querySelector('.l').value.toLowerCase()}</li>`)
    document.querySelector('.m').value = ''
    document.querySelector('.l').value = ''
    document.querySelector('.z').value = ``
  }

})

document.querySelector('.icon0').addEventListener('click', function(e){
  e.preventDefault()
  warn.classList.add('hide')
})

document.querySelector('.e').addEventListener('click', function(e){
  e.preventDefault()
    if(words.length === 0){
        warn2.classList.remove('hide')
        warn.classList.add('hide')
      document.querySelector('.icon').addEventListener('click', function(e){
        e.preventDefault()
  warn2.classList.add('hide')
})
      return
    }
document.querySelector('.wordks').classList.add('hide')
document.querySelector('.w').classList.remove('hide')
    document.querySelector('.add').classList.add('hide')
    let random_num = Math.trunc(Math.random() * words.length + 0)
    question = words[random_num];
    previous = random_num;
    document.querySelector('.a').textContent = `${question[1]}`
    document.querySelector('.v').textContent = 'Answer The Question'
              document.querySelector('.l').value = ``
            document.querySelector('.m').value = ``
                        document.querySelector('.z').value = ``
})

document.querySelector('.j').addEventListener('click', function(){
    let check = 'wrong'
    const guess = document.querySelector('.z').value.toLowerCase()
        if(question[0] === guess){
           check = 'correct'
        }

    if(check === 'correct'){
        document.querySelector('.q').style.backgroundColor = '#4bbb7d'
        document.querySelector('.v').textContent = `You got the previous question CORRECT`
        scoreRight += 1
        document.querySelector('.correct').textContent = `Correct: ${scoreRight}`
    let random_num = Math.trunc(Math.random() * words.length + 0)
    let type = false
    if (previous === random_num && words.length > 1){
      type = true
    }
    while(type){
      random_num = Math.trunc(Math.random() * words.length + 0)
      if (previous === random_num && words.length > 1){
        type = true
      } else {
        break
      }
    }
    previous = random_num;
    question = words[random_num]
    document.querySelector('.a').textContent = `${question[1]}`
                    document.querySelector('.l').value = ``
            document.querySelector('.m').value = ``
    }

    if(check === 'wrong'){
        document.querySelector('.v').textContent = `You got the previous question WRONG`
        document.querySelector('.q').style.backgroundColor = '#fd424b'
    let random_num = Math.trunc(Math.random() * words.length + 0)
    let type = false
    if (previous === random_num && words.length > 1){
      type = true
    }
    while(type){
      random_num = Math.trunc(Math.random() * words.length + 0)
      if (previous === random_num && words.length > 1){
        type = true
      } else {
        break
      }
    }
    previous = random_num;
    question = words[random_num]
    document.querySelector('.a').textContent = `${question[1]}`
        document.querySelector('.z').value = ''
        scoreWrong += 1
        document.querySelector('.wrong').textContent = `Wrong: ${scoreWrong}`
                    document.querySelector('.l').value = ``
            document.querySelector('.m').value = ``
    }
              document.querySelector('.z').value = ``
})


document.querySelector('.restart-btn').addEventListener('click', function(){
    words.forEach(i => words.splice(i))
    document.querySelector('.w').classList.add('hide')
    document.querySelector('.list-words').remove()
    document.querySelector('.wordks').classList.remove('hide')
    document.querySelector('.wordks').insertAdjacentHTML("beforeend", "<ul class='list-words'><li class='mv'>Add Some Words To Be Quizzed On</li></ul>")
 warn.classList.add('hide') 
 warn2.classList.add('hide') 
    document.querySelector('.add').classList.remove('hide')
    document.querySelector('.a').textContent = `Add Some Words To Be Quizzed On`
    document.querySelector('.q').style.backgroundColor = 'white'
    document.querySelector('.v').textContent = 'Add Some Words To Be Quizzed On'
          document.querySelector('.wrong').textContent = `Wrong: 0`
          document.querySelector('.correct').textContent = `Correct: 0`
      scoreRight = 0
      scoreWrong = 0
      document.querySelector('.z').value = ''
            document.querySelector('.l').value = ``
            document.querySelector('.m').value = ``

})

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const openModal = function (e) {
  e.preventDefault()
  modal.classList.remove('hide');
  overlay.classList.remove('hide');
};

const closeModal = function () {
  modal.classList.add('hide');
  overlay.classList.add('hide');
};
btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal))

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hide')) {
    closeModal();
  }
});