import PhotoSwipeLightbox from"https://cdn.jsdelivr.net/npm/photoswipe@5/dist/photoswipe-lightbox.esm.min.js";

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

const gallery=
document.getElementById("gallery");

images.forEach((image)=>{
    const link=
    document.createElement("a");
    link.href=`images/${image}`;
    link.dataset.pswpWidth="1200";
    link.dataset.pswpHeight="1200";

    const img=
document.createElement("img");
    img.src=`images/${image}`;
    img.alt=image;

    console.log(link.href);

    link.appendChild(img);
    gallery.appendChild(link);
});

const lightbox=new
PhotoSwipeLightbox({
    gallery:"#gallery",
    children:"a",
    pswpModule:()=>import("https://cdn.jsdelivr.net/npm/photoswipe@5/dist/photoswipe.esm.min.js")
});

lightbox.init();

console.log("PhotoSwipe init");

gallery.addEventListener("click", ()=>{
    console.log("cliccked")
});