const projects = [

{
    id:'cooking',
    title:'Cooking Voice Recognition',
    cat:'VOICE • AI',
    desc:'A voice-based project designed to recognize cooking-related commands or inputs and present the relevant result/action.',
    tech:['Python','Speech Recognition','NLP'],
    features:[
        'Voice input',
        'Recognition flow',
        'Cooking-related command handling'
    ],
    image:'assets/projects/cooking-voice.png',
    demo:'https://github.com/Snehal-Patil-9868/Snehal-portfolio/releases/download/v1.0/cooking-voice-demo.mp4',
    github:''
},

{
    id:'stress',
    title:'Stress Prediction',
    cat:'MACHINE LEARNING',
    desc:'A machine-learning project that predicts a stress level from selected input features.',
    tech:['Python','Machine Learning','Scikit-learn','Pandas'],
    features:[
        'Input-based prediction',
        'ML model pipeline',
        'Prediction result display'
    ],
    image:'assets/projects/stress-prediction.png',
    demo:'https://github.com/Snehal-Patil-9868/Snehal-portfolio/releases/download/v1.0/stress-prediction-demo.mp4',
    github:''
},

{
    id:'instagram',
    title:'Instagram Prediction',
    cat:'DATA • ML',
    desc:'A prediction/analysis project built around Instagram-related data and engagement-oriented inputs.',
    tech:['Python','Machine Learning','Data Analysis'],
    features:[
        'Data preprocessing',
        'Prediction/analysis',
        'Result visualization'
    ],
    image:'assets/projects/instagram-prediction.png',
    demo:'https://github.com/Snehal-Patil-9868/Snehal-portfolio/releases/download/v1.0/instagram-prediction-demo.mp4',
    github:''
},

{
    id:'medicine',
    title:'Interview chatboat',
    cat:'AI • DATA',
    desc:'A machine-learning based project that predicts a suitable medicine/result from provided inputs.',
    tech:['Python','Machine Learning','Pandas','Scikit-learn'],
    features:[
        'User input',
        'ML prediction',
        'Result presentation'
    ],
    image:'assets/projects/medicine-prediction.png',
    demo:'https://github.com/Snehal-Patil-9868/Snehal-portfolio/releases/download/v1.0/Medicine-Prediction-demo.mp4',
    github:''
},

{
    id:'battery',
    title:'Mobile Battery Life Estimator',
    cat:'PREDICTION • ANALYTICS',
    desc:'A prediction project that estimates remaining mobile battery life using usage-related inputs and system parameters.',
    tech:['Python','Machine Learning','Data Analysis'],
    features:[
        'Usage input',
        'Battery-life estimation',
        'Prediction output'
    ],
    image:'assets/projects/battery-estimator.png',
    demo:'https://github.com/Snehal-Patil-9868/Snehal-portfolio/releases/download/v1.0/battery-estimator-demo.mp4',
    github:''
}
];


const grid = document.querySelector('#projectGrid');
const tg = document.querySelector('#techGrid');
const modal = document.querySelector('#modal');


/* ================= PROJECT CARDS ================= */

grid.innerHTML = projects.map(p => `

<article class="card">

    <div class="preview">
        <img src="${p.image}" alt="${p.title} screenshot">
    </div>

    <div class="body">

        <p class="eyebrow">${p.cat}</p>

        <h3>${p.title}</h3>

        <p>${p.desc}</p>

        <div class="chips">
            ${p.tech.map(x => `<span class="chip">${x}</span>`).join('')}
        </div>

        <div class="actions">

            <button
                class="btn primary"
                onclick="openProject('${p.id}')">
                View Demo →
            </button>

            <button
                class="btn ghost"
                onclick="openProject('${p.id}')">
                Details
            </button>

        </div>

    </div>

</article>

`).join('');


/* ================= TECHNOLOGIES ================= */

tg.innerHTML = [...new Set(projects.flatMap(p => p.tech))]
.map(x => `<span class="techitem">${x}</span>`)
.join('');


/* ================= OPEN PROJECT ================= */

window.openProject = id => {

    const p = projects.find(x => x.id === id);

    if (!p) return;


    document.querySelector('#cat').textContent = p.cat;

    document.querySelector('#title').textContent = p.title;

    document.querySelector('#desc').textContent = p.desc;


    document.querySelector('#mtech').innerHTML =
        p.tech.map(x => `<span class="chip">${x}</span>`).join('');


    document.querySelector('#features').innerHTML =
        p.features.map(x => `<li>${x}</li>`).join('');


    /* ================= VIDEO ================= */

    document.querySelector('#media').innerHTML = `

    <video
        id="projectVideo"
        controls
        autoplay
        playsinline
        preload="auto"
        style="
            width:100%;
            max-width:100%;
            height:auto;
            max-height:500px;
            display:block;
            background:#000;
            border-radius:20px;
        "
    >
        <source src="${p.demo}" type="video/mp4">
    </video>

`;


    /* Live Demo button */

    const demoBtn = document.querySelector('#demo');

    demoBtn.href = '#';

    demoBtn.style.opacity = '1';

    demoBtn.textContent = '▶ Play Demo';


    demoBtn.onclick = e => {

        e.preventDefault();

        const video = document.querySelector('#projectVideo');

        if (video) {

            if (video.paused) {
                video.play();
                demoBtn.textContent = '⏸ Pause Demo';
            }

            else {
                video.pause();
                demoBtn.textContent = '▶ Play Demo';
            }

        }

    };


    /* GitHub */

    setLink('#git', p.github);


    modal.classList.add('open');

    document.body.style.overflow = 'hidden';

};


/* ================= LINK FUNCTION ================= */

function setLink(sel, url) {

    const e = document.querySelector(sel);

    e.href = url || '#';

    e.style.opacity = url ? '1' : '.55';

    if (url) {

        e.onclick = null;

    }

    else {

        e.onclick = event => event.preventDefault();

    }

}


/* ================= CLOSE MODAL ================= */

function close() {

    const video = document.querySelector('#projectVideo');

    if (video) {
        video.pause();
    }

    modal.classList.remove('open');

    document.body.style.overflow = '';

}


/* Close buttons */

document.querySelectorAll('[data-close]')
.forEach(e => e.onclick = close);


/* ESC key */

document.addEventListener('keydown', e => {

    if (e.key === 'Escape') {
        close();
    }

});


/* ================= MOBILE MENU ================= */

const menu = document.querySelector('.menu');

const links = document.querySelector('.links');


menu.onclick = () => {

    links.classList.toggle('open');

};


links.querySelectorAll('a').forEach(a => {

    a.onclick = () => {
        links.classList.remove('open');
    };

});