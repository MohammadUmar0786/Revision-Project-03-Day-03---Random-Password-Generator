const alphabets = [
  'A','B','C','D','E','F','G','H','I','J',
  'K','L','M','N','O','P','Q','R','S','T',
  'U','V','W','X','Y','Z',
  'a','b','c','d','e','f','g','h','i','j',
  'k','l','m','n','o','p','q','r','s','t',
  'u','v','w','x','y','z'
];

const specialChars = [
  '!','@','#','$','%','^','&','*','(',')',
  '-','_','+','=','{','}','[',']',
  ':',';','"',"'",'<','>','?','/','|','\\'
];

const pass = document.querySelector('p');
const button = document.querySelector('button');

button.addEventListener('click',()=>{

    const minlength = 8
    let finalPassword = '';

    while(finalPassword.length<minlength){
    
    const number = Math.floor(Math.random()*1000);
    const alphabetIndex = Math.floor(Math.random()*alphabets.length);
    const specialCharsIndex = Math.floor(Math.random()*specialChars.length);

    finalPassword += number+alphabets[alphabetIndex]+specialChars[specialCharsIndex];

    pass.innerText = `Password: ${finalPassword.slice(0,minlength)}`;
    }
})