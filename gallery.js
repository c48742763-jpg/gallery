const images=[
    "sample1.png",
    "sample2.png",
    "sample3.png",
    "sample4.png",
    "sample5.png",
    "sample6.png",
    "sample7.png",
    "sample8.png",
    "sample9.png",
    "sample10.png",
    "sample11.png",
    "sample12.png",
    "sample13.png",
    "sample14.png",
    "sample15.png",
    "sample16.png",
    "sample17.png",
    "sample18.png",
    "sample19.png",
    "sample20.png",
    "sample21.png",
    "sample23.png",
    "sample24.png",
    "sample25.png",
    "sample26.png",
    "sample27.png",
    "sample28.png",
    "sample29.png",
    "sample30.png",
];

const gallery=document.getElementById("gallery");
const modal=document.getElementById("modal");
const modalImage=document.getElementById("modalImage");

const closeBtn=document.getElementById("close");
const prevBtn=document.getElementById("prev");
const nextBtn=document.getElementById("next");

let currenIndex=0;

function openModal(index){
    currenIndex=index;
    modalImage.src=`images/${images[currenIndex]}`;
modal.classList.remove("hidden");
}

function closeModal(){
    modal.classList.add("hidden");
}

function showNext(){
    currenIndex++;
    if (currenIndex >=images.length){
        currenIndex=0;}
    modalImage.src=`images/${images[currenIndex]}`;
}

function showPrev(){
    currenIndex--;
    if(currenIndex<0){
        currenIndex=images.length-1;
    }

    modalImage.src=`images/${images[currenIndex]};`
}
images.forEach((image,index)=>{
    const img=document.createElement("img");
    img.src=`images/${image}`;
    img.alt=image;
    img.addEventListener("click",()=>{
        openModal(index);
    })
    gallery.appendChild(img);
});

closeBtn.addEventListener("click",closeModal);
nextBtn.addEventListener("click",showNext);
prevBtn.addEventListener("click",showPrev);
modal.addEventListener("click",(e)=>{
    if(e.target===modal){
        closeModal();
    }
});

document.addEventListener("keybown",(e)=>{
    if(modal.classList.contains("hidden"))return;
    if(e.key==="Escape"){
        closeModal();
    }
    if(e.key==="ArrowRight"){
        showNext();
    }
    if(e.key==="ArrowLeft"){
        showPrev();
    }
});

let touchStartX=0;
let touchEndx=0;

modal.addEventListener("touchstart",(e)=>{
    touchStartX=e.changedTouches[0].clientX;
});

modal.addEventListener("touchend",(e)=>{
    touchEndx=e.changedTouches[0].clientX;
    const distance=touchEndx-touchStartX;

    //右へスワイプ
    if(distance>50){
        showPrev();
    }
    //左へスワイプ
    if(distance<-50){
        showNext();
    }
});

console.log(closeBtn);
console.log(prevBtn);
console.log(nextBtn);
