const btn = document.querySelector('button');
const span = document.getElementById('updateContent');
btn.onclick=function(){
    const name = prompt('Enter your name');
    span.textContent = name+"🎉🎉🎉";
}