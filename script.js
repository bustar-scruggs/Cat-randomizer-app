const button= document.querySelector('button');
const catImg=document.getElementById("catImg");
button.addEventListener('click',()=>{
  catImg.src='https://cataas.com/cat';
  catImg.style.display='block';
});