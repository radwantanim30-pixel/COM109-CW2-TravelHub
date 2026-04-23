const slider=document.getElementById('slider');
const hero=document.getElementById('hero');
const cards=document.querySelectorAll('.place-card');

function slideRight(){
slider.scrollBy({
left:370,
behavior:'smooth'
});
}

function slideLeft(){
slider.scrollBy({
left:-370,
behavior:'smooth'
});
}

slider.addEventListener('wheel',function(e){
e.preventDefault();
slider.scrollLeft += e.deltaY;
});

const backgrounds=[
'images/Bali.jpeg',
'images/japan.jpg',
'images/santorini.jpg',
'images/paris.jpg',
'images/swiss.jpg',
'images/maldives.jpg'
];

const backgroundSets = [
['images/bali1.jpeg','images/bali2.jpeg','images/bali3.jpeg'],
['images/dubai1.jpeg','images/dubai2.jpeg','images/dubai3.jpeg'],
['images/nyc1.jpeg','images/nyc2.jpeg','images/nyc3.jpeg'],
['images/paris1.jpg','images/paris2.avif','images/paris3.webp'],
['images/edin1.jpeg','images/edin2.jpeg','images/edin3.jpeg'],
['images/zer1.jpeg','images/zer2.jpeg','images/zer3.jpeg']
];

let bgInterval;

cards.forEach((card,index)=>{
card.addEventListener('mouseenter',()=>{
clearInterval(bgInterval);
let i=0;
hero.style.background=`linear-gradient(rgba(0,0,0,.2),rgba(0,0,0,.35)), url(${backgroundSets[index][0]}) center/cover`;

bgInterval=setInterval(()=>{
i=(i+1)%backgroundSets[index].length;
hero.style.background=`linear-gradient(rgba(0,0,0,.2),rgba(0,0,0,.35)), url(${backgroundSets[index][i]}) center/cover`;
},2500);
});

card.addEventListener('mouseleave',()=>{
clearInterval(bgInterval);
});
});
