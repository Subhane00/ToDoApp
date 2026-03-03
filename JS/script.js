const submit = document.querySelector('#submit');
const input = document.querySelector('input');
const list = document.querySelector('#list');
const form = document.querySelector('form');
const info= document.querySelector('#info');

let say=0;

const toDo = (e) => {
    e.preventDefault();
    if (input.value === '') {
        alert('Hmm, nəsə eləmək lazımdır')
    } else if (input.value === 'yatmaq isteyirem') {
        alert('Nəzərdə tutduğum bu deyildi 😣 ')

    } else {
        // const okay= document.createElement('input');
        // okay.type='checkbox';


        const li = document.createElement('li');
        li.textContent = input.value;

        const deletebtn = document.createElement('button');
        deletebtn.innerHTML = '<i class="fa-solid fa-delete-left"></i>';

        li.onclick=()=>{
            li.style.textDecoration= 'line-through';
        }
 

        deletebtn.onclick = () => {
            li.remove();
            say--;
        info.innerHTML= `you have <span>${say} tasks`;
        }

        list.append(li);
        // li.append(okay);
        li.append(deletebtn);
        say++;

        info.innerHTML= `you have <span>${say} tasks`;


        input.onkeydown = () => {
            input.style.height = '50px';
            input.style.transition = '.5s';
            input.style.border = '#ffffff';
        }

        input.onkeyup = () => {
            input.style.height = '30px';
            input.style.transition = '.5s';
        }

    }

    input.value = '';

};

form.onsubmit = toDo;

