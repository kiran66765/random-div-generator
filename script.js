var btn=document.querySelector('button')
var main=document.querySelector('main')

btn.addEventListener('click',function(){
    var div=document.createElement('div')
    var x=Math.floor(Math.random()*90)
    var y=Math.floor(Math.random()*90)
    var scl=Math.floor(Math.random()*3)
    var r=Math.floor(Math.random()*360)
    var c1=Math.floor(Math.random()*256)
    var c2=Math.floor(Math.random()*256)
    var c3=Math.floor(Math.random()*256)
    var size=Math.floor(Math.random()*70);
    var shape=Math.floor(Math.random()*30)
    // div.style.height='50px'
    // div.style.width='50px'
    div.style.backgroundColor=`rgb(${c1},${c2},${c3})`
    div.style.left=x+'%';
    div.style.top=y+'%';
    div.style.transform=scl
    div.style.rotate=r+'deg'
    div.style.height=size+'px';
    div.style.width=size+'px';
     div.style.borderRadius=shape+'px'


    div.style.position='absolute'
    main.appendChild(div)
    console.log(div)
})