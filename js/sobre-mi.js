/****************************************************/
/* ELEMENTOS */
/****************************************************/
const aboutModal = document.getElementById("aboutModal");
const aboutTitle = document.getElementById("titleAbout");
const aboutText = document.getElementById("textAbout");
const aboutLoader = document.getElementById('loaderAbout');
const aboutImage = document.getElementById("imageAbout");
const aboutVideo = document.getElementById("videoAbout");
const aboutCounter = document.getElementById("counterAbout");
const aboutPrev = document.getElementById("prevAbout");
const aboutNext = document.getElementById("nextAbout");
const aboutClose = document.getElementById("btnCloseAbout");

/****************************************************/
/* BOTONES SOBRE MI */
/****************************************************/
const aboutLinks = document.querySelectorAll(".me-content");
let aboutActual = 0;
let pendingaboutImage = null;

/****************************************************/
/* DATOS */
/****************************************************/
const sobreMi = [
    //-- Descripción
    {},
    //-- Álbum
    {
        titulo: "Álbum",
        pagina: 0,
        pages: [
            {img: "https://i.postimg.cc/FH02SthB/MG-0761.jpg"},
            {img: "https://i.postimg.cc/LXcJtqKb/Workout-Duro.jpg"},
            {img: "https://i.postimg.cc/2SGH9fJ4/IMG-20260813-144728149.png"},
            {img: "https://i.postimg.cc/dV7JKGTj/IMG-20260811-184121014-HDR.png"},
            {
                text: `
                    <p>Acrobatic at the Willis Tower of Chicago (USA):</p>
                `,
                img: "https://i.postimg.cc/vZBPmgRp/wdewfewfewfe.jpg"
            },
            {img: "https://i.postimg.cc/yYnQBh51/sfhsafbjsdfsjadkvbvkjdsfhusdjk.jpg"},
            {img: "https://i.postimg.cc/9M2byQyG/Imagen-CV.jpg"},
            {img: "https://i.postimg.cc/3Rh12x21/Imagen-CV-Band-W.png"},
            {img: "https://i.postimg.cc/RFmdwZww/IMG-20250814-202156.jpg"},
            {img: "https://i.postimg.cc/bv5N8LcP/1.jpg"},
            {img: "https://i.postimg.cc/RZXZp4gN/2.jpg"},
            {img: "https://i.postimg.cc/BvbQdkzN/3.jpg"},
            {img: "https://i.postimg.cc/L8HsVnBc/4.jpg"},
            {img: "https://i.postimg.cc/kMKX3xjr/5.jpg"},
            {img: "https://i.postimg.cc/C5GFGgZM/6.jpg"},
            {img: "https://i.postimg.cc/C1fMKDSq/7.jpg"},
            {img: "https://i.postimg.cc/NFqs2MjP/8.jpg"},
            {img: "https://i.postimg.cc/15SR9fT8/9.jpg"},
            {img: "https://i.postimg.cc/T3YRDBTG/10.jpg"},
            {img: "https://i.postimg.cc/8PbpsTQt/11.jpg"},
            {img: "https://i.postimg.cc/pdmR0896/12.jpg"},
            {img: "https://i.postimg.cc/HkZT43LM/13.jpg"},
            {img: "https://i.postimg.cc/nLNZNzBc/14.jpg"},
            {img: "https://i.postimg.cc/ZR3ZmSxP/15.jpg"},
            {img: "https://i.postimg.cc/prHvX6sw/16.jpg"},
            {img: "https://i.postimg.cc/7hnkCncf/17.jpg"},
            {img: "https://i.postimg.cc/zDC5PqB8/18.jpg"},
            {img: "https://i.postimg.cc/9MH1L1md/19.png"},
            {img: "https://i.postimg.cc/ydSCwMvr/20.png"},
            {img: "https://i.postimg.cc/0N4qXkdw/21.png"},
            {img: "https://i.postimg.cc/Dz0TcJsh/22.png"},
            {img: "https://i.postimg.cc/rw8cKYwK/23.png"},
            {img: "https://i.postimg.cc/VkDwMBJ4/24.png"},
            {img: "https://i.postimg.cc/PrbTfkhg/25.png"},
            {img: "https://i.postimg.cc/WbcsP4Rm/26.png"}, 
            {img: "https://i.postimg.cc/XNCnhCP7/27.png"}, 
            {img: "https://i.postimg.cc/qqy0CPKC/28.png"},
            {img: "https://i.postimg.cc/W3QTzNdv/29.png"}, 
            {img: "https://i.postimg.cc/50HffYNg/30.png"}, 
            {img: "https://i.postimg.cc/q7DkfX0g/31.png"},
            {img: "https://i.postimg.cc/0Ny8HXTL/32.png"}, 
            {img: "https://i.postimg.cc/L8T9DFbt/33.png"}, 
            {img: "https://i.postimg.cc/521982n9/34.png"},
            {img: "https://i.postimg.cc/9FyF47PN/35.png"},
            {img: "https://i.postimg.cc/jqpSdXf7/36.png"},
            {img: "https://i.postimg.cc/kM65mZ2C/37.png"},
            {img: "https://i.postimg.cc/t7QwQ7Ys/38.png"}, 
            {img: "https://i.postimg.cc/GtsV5vh0/39.png"}, 
            {img: "https://i.postimg.cc/nL0yjHwW/40.png"},
            {img: "https://i.postimg.cc/jjxVSWvN/41.png"}, 
            {img: "https://i.postimg.cc/x1yDQGGn/42.png"}, 
            {img: "https://i.postimg.cc/4xTkj29W/43.png"},
            {img: "https://i.postimg.cc/c43G9GrK/44.png"}, 
            {img: "https://i.postimg.cc/66gNfp5J/45.png"}, 
            {img: "https://i.postimg.cc/tJKQq2mC/46.png"},
            {img: "https://i.postimg.cc/1Xn11LBj/47.png"}, 
            {img: "https://i.postimg.cc/NMPvVg6X/48.png"}, 
            {img: "https://i.postimg.cc/QtMr0BTs/49.png"},
            {img: "https://i.postimg.cc/hGsBL8hp/50.png"}, 
            {img: "https://i.postimg.cc/wBgzR4x1/51.png"}, 
            {img: "https://i.postimg.cc/7ZgD6r4v/52.png"},
            {img: "https://i.postimg.cc/cLq004VM/53.png"}, 
            {img: "https://i.postimg.cc/sDGskZ0g/54.png"}, 
            {img: "https://i.postimg.cc/3rc3fZ1q/55.png"},
            {img: "https://i.postimg.cc/sxqyBV1z/56.png"}, 
            {img: "https://i.postimg.cc/RFCvys2k/57.png"}, 
            {img: "https://i.postimg.cc/SKfyZF1L/58.png"},
            {img: "https://i.postimg.cc/nrCpcsFT/59.png"}, 
            {img: "https://i.postimg.cc/SKhS7NdN/60.png"}, 
            {img: "https://i.postimg.cc/L8f41Zzb/61.png"},
            {img: "https://i.postimg.cc/4NYxX0nZ/62.png"}, 
            {img: "https://i.postimg.cc/vHCHTv6n/63.png"}, 
            {img: "https://i.postimg.cc/qBb7VrJj/64.png"}
        ]
    },
    //-- Creciendo
    {
        titulo: "Creciendo",
        pagina: 0,
        pages: [
            {img: "https://i.postimg.cc/yYpGLGF7/1.jpg"},
            {img: "https://i.postimg.cc/Bn8VkCgH/2.jpg"},
            {img: "https://i.postimg.cc/zDj6gvvb/3.jpg"},
            {img: "https://i.postimg.cc/VLkTBw07/4.jpg"},
            {img: "https://i.postimg.cc/mg05sFXq/5.jpg"},
            {img: "https://i.postimg.cc/1zwY55bz/6.jpg"},
        ]
    },
    //-- Recuerdos
    {
        titulo: "Recuerdos",
        pagina: 0,
        pages: [
            {img: "https://i.postimg.cc/8kxDZwLQ/1.jpg"},
            {img: "https://i.postimg.cc/4xgGgd8W/2.jpg"},
            {img: "https://i.postimg.cc/nVXpKNjG/3.jpg"},
            {img: "https://i.postimg.cc/rFWT3W9d/4.jpg"},
            {img: "https://i.postimg.cc/2S7D8DMr/5.jpg"},
            {img: "https://i.postimg.cc/ZqfzpLJQ/6.jpg"},
            {img: "https://i.postimg.cc/tTYQ5VT4/7.jpg"},
            {img: "https://i.postimg.cc/tTw0mCZt/8.jpg"},
            {img: "https://i.postimg.cc/zvhmmZTm/9.jpg"},
            {img: "https://i.postimg.cc/Y2LBLgZX/10.jpg"},
            {img: "https://i.postimg.cc/fT4ncyhM/11.jpg"},
            {img: "https://i.postimg.cc/BQxWM3qH/12.png"},
            {img: "https://i.postimg.cc/QCSNfYWZ/13.png"},
            {img: "https://i.postimg.cc/yx7YXCxT/14.png"},
            {img: "https://i.postimg.cc/QtQdTd8t/15.png"},
            {video: "https://streamable.com/e/bhgnf3"},
            {img: "https://i.postimg.cc/tgVT9z8F/16.png"},
            {img: "https://i.postimg.cc/k4mb5qfB/IMG20250331210553.png"},
            {img: "https://i.postimg.cc/4y64vHHB/17.png"},
            {img: "https://i.postimg.cc/MH2KjmHn/18.png"},
            {img: "https://i.postimg.cc/26BS6Kkp/19.png"},
            {img: "https://i.postimg.cc/fbPbMNhj/20.png"}, 
            {img: "https://i.postimg.cc/Cxm168P2/21.png"}, 
            {img: "https://i.postimg.cc/CxF5N7ND/22.png"},
            {img: "https://i.postimg.cc/L6khLwz2/23.png"}, 
            {img: "https://i.postimg.cc/BQfX84Pm/24.png"}, 
            {img: "https://i.postimg.cc/pVFmXpr9/25.png"},
            {img: "https://i.postimg.cc/GtGtMSVP/26.png"}, 
            {img: "https://i.postimg.cc/CKxZF7nY/27.png"}, 
            {img: "https://i.postimg.cc/HLvrjMbM/28.png"},
            {img: "https://i.postimg.cc/76CfzLNW/29.png"}, 
            {img: "https://i.postimg.cc/RFjqLzsV/30.png"},
            {video: "https://streamable.com/e/27mssq"},
            {img: "https://i.postimg.cc/2S4k32kf/Orange.png"},
            {img: "https://i.postimg.cc/CKSF8k5n/Movistar.png"},
            {img: "https://i.postimg.cc/VNgzWv0G/Vodafone.png"},
            {img: "https://i.postimg.cc/HkGWpfC2/MTS.png"}
        ]
    },
    //-- Familia
    {
        titulo: "Familia",
        pagina: 0,
        pages: [
            {img: "https://i.postimg.cc/wv5YKdwb/Antepasados-hasta-mi.png"},
            {
                text: `
                    <h3>Todos mis apellidos junto a mi nombre:</h3>
                    <p><b>Nombre:</b> Alejandro</p>
                    <p><b>Apellidos:</b> Fernández Pérez Escalante Estébanez Megino Llanos Castaño Nieto Nieto -?- Almellones Matilla Tineo Bayón Ruiz Alonso</p>
                `
            },
            {img: "https://i.postimg.cc/Jnyctbyv/Familiares-Paternos.png"},
            {img: "https://i.postimg.cc/zv7cFCjF/Familiares-Maternos.png"},
        ]
    },
    //-- Amores
    {
        titulo: "Amores",
        pagina: 0,
        pages: [
            {img: "https://i.postimg.cc/YC3CtXb2/relacion1.png"},
            {img: "https://i.postimg.cc/Qdbdj60D/relacion2.png"},
            {img: "https://i.postimg.cc/5NmVzXLf/relacion3.png"},
            {img: "https://i.postimg.cc/8zHzTytT/relacion4.png"},
            {img: "https://i.postimg.cc/Hk2kTSBH/relacion5.png"},
            {img: "https://i.postimg.cc/13H3yWJq/relacion6.png"},
            {img: "https://i.postimg.cc/xTKN15Gg/relacion8.png"},
            {img: "https://i.postimg.cc/Wb7vZdgv/relacion7.png"},
            {img: "https://i.postimg.cc/NF7WRnyX/otras-Relaciones.png"},
        ]
    },
    //-- Salud Bucal
    {
        titulo: "Salud Bucal",
        pagina: 0,
        pages: [
            {img: "https://i.postimg.cc/gjbzRsbD/1.png"},
            {img: "https://i.postimg.cc/fyQzXCQB/2.png"},
            {img: "https://i.postimg.cc/3NQ8p1Q9/3.png"},
            {img: "https://i.postimg.cc/fyQzXCQC/4.png"},
        ]
    },
];

/****************************************************/
/* RENDER */
/****************************************************/
function mostrarLoaderAbout() {
    aboutLoader.style.display = "block";
    aboutImage.style.display = "none";
}

function ocultarLoaderAbout() {
    aboutLoader.style.display = "none";
}

function cargarImagenAbout(url) {
    if (!url) {
        aboutImage.removeAttribute('src');
        aboutImage.style.display = 'none';
        aboutLoader.style.display = 'none';
        return;
    }

    mostrarLoaderAbout();

    const img = new Image();
    pendingaboutImage = img;

    img.onload = () => {
        if (pendingaboutImage !== img) return;
        aboutImage.src = url;
        aboutImage.style.display = 'block';
        ocultarLoaderAbout();
        pendingaboutImage = null;
    };

    img.onerror = () => {
        if (pendingaboutImage !== img) return;
        ocultarLoaderAbout();
        aboutImage.style.display = 'none';
        pendingaboutImage = null;
    };

    img.src = url;
}

function renderAbout(){
    const about = sobreMi[aboutActual];
    const page = about.pages[about.pagina];
    aboutTitle.textContent = about.titulo;
    aboutCounter.textContent = `${about.pagina + 1} / ${about.pages.length}`;

    /******** TEXTO ********/
    if(page.text){
        aboutText.innerHTML = page.text;
        aboutText.style.display = "block";
    }else{
        aboutText.innerHTML = "";
        aboutText.style.display = "none";
    }

    cargarImagenAbout(page.img);

    /******** VIDEO ********/
    if(page.video){
        aboutVideo.src = page.video;
        aboutVideo.style.display = "block";
    }else{
        aboutVideo.removeAttribute("src");
        aboutVideo.style.display = "none";
    }
}

/****************************************************/
/* ABRIR */
/****************************************************/
aboutLinks.forEach(item=>{
    item.addEventListener("click",()=>{
        if(item.dataset.about === undefined) return;
        aboutActual = Number(item.dataset.about);
        sobreMi[aboutActual].pagina = 0;
        renderAbout();
        aboutModal.classList.add("active");
    });
});

/****************************************************/
/* CERRAR */
/****************************************************/
function cerrarAbout(){
    aboutModal.classList.remove("active");
    aboutVideo.removeAttribute("src");
}
aboutClose.addEventListener("click",cerrarAbout);
aboutModal.addEventListener("click",(e)=>{
    if(e.target===aboutModal){
        cerrarAbout();
    }
});
document.addEventListener("keydown",(e)=>{
    if(e.key==="Escape"){
        cerrarAbout();
    }
});

/****************************************************/
/* SIGUIENTE */
/****************************************************/
aboutNext.addEventListener("click",()=>{
    const about = sobreMi[aboutActual];
    about.pagina++;
    if(about.pagina>=about.pages.length){
        about.pagina=0;
    }
    renderAbout();
});

/****************************************************/
/* ANTERIOR */
/****************************************************/
aboutPrev.addEventListener("click",()=>{
    const about = sobreMi[aboutActual];
    about.pagina--;
    if(about.pagina<0){
        about.pagina = about.pages.length-1;
    }
    renderAbout();
});