let previous = document.querySelector('#pre');
let play = document.querySelector('#play');
let next = document.querySelector('#next');
let title = document.querySelector('#title');
let slider = document.querySelector('#duration_slider');
let show_duration = document.querySelector('#show_duration');
let albumArtContainer = document.querySelector('#albumArt');
let albumImage = document.querySelector('#albumImage');

let timer;

let index_no = 0;
let Playing_song = false;

let track = document.createElement('audio');
track.volume = 0.5;

let All_song = [
   {
     name: "Major Lazer Ellie Goulding - Powerful",
     path: "Songs/Major Lazer Ellie Goulding - Powerful.mp3"
   },
   {
     name: "Skrillex Damian Jr. Gong Marley - Make It Bun Dem",
     path: "Songs/Skrillex Damian Jr. Gong Marley - Make It Bun Dem.mp3"
   },
   {
     name: "Ado - Backlight",
     path: "Songs/Ado - Backlight.mp3"
   }
];

const albumArt = [
	'imgs/powerful.jpg',
	'imgs/Make it bun dem.jpg',
	'imgs/Backlight.jpg'
];

const colorBar = [
	'rgb(0, 0, 255)',
	'rgb(71, 255, 0)',
	'rgb(255, 0, 0)'
];

const colorButtons = [
	'rgb(0, 0, 255)',
	'rgb(61, 245, 0)',
	'rgb(255, 0, 0)'
];

const colorHover = [
	'rgb(0, 0, 255)',
	'rgb(71, 255, 0)',
	'rgb(255, 0, 0)'
];

let audioContext;
let analyser;
let audioSource;
let isVisualizationInitialized = false;

function load_track(index_no){
	clearInterval(timer);
	reset_slider();

	track.src = All_song[index_no].path;
	title.innerHTML = All_song[index_no].name;
    track.load();

	timer = setInterval(range_slider, 1000);

	albumImage.src = albumArt[index_no];

	title.setAttribute("style", "color: " + colorButtons[index_no]);
	play.setAttribute("style", "background: " + colorButtons[index_no]);
	
	previous.setAttribute("style", "background: " + colorButtons[index_no] + " !important");
	next.setAttribute("style", "background: " + colorButtons[index_no] + " !important");

	updateSliderColor(index_no);
	previous.onmouseover = function(){
		previous.setAttribute("style", "background: " + colorHover[index_no] + " !important; transform: scale(1.1);");
	};
	next.onmouseover = function(){
		next.setAttribute("style", "background: " + colorHover[index_no] + " !important; transform: scale(1.1);");
	};
	previous.onmouseout = function(){
		previous.setAttribute("style", "background: " + colorButtons[index_no] + " !important; transform: scale(1);");
	};
	next.onmouseout = function(){
		next.setAttribute("style", "background: " + colorButtons[index_no] + " !important; transform: scale(1);");
	};

	barsColors();
}

let sliderStyleElement = null;

function updateSliderColor(index) {
    const color = colorButtons[index];
    
    if (sliderStyleElement) {
        document.head.removeChild(sliderStyleElement);
    }
    
    sliderStyleElement = document.createElement('style');
    sliderStyleElement.innerHTML = `
        #duration_slider::-webkit-slider-thumb {
            background: ${color} !important;
            box-shadow: 0 0 10px ${color.replace('rgb', 'rgba').replace(')', ', 0.5)')} !important;
        }
        #duration_slider::-moz-range-thumb {
            background: ${color} !important;
            box-shadow: 0 0 10px ${color.replace('rgb', 'rgba').replace(')', ', 0.5)')} !important;
        }
    `;
    document.head.appendChild(sliderStyleElement);
}

load_track(index_no);

function justplay(){
 	if(Playing_song == false){
 		playsong();
 	} else {
 		pausesong();
 	}
}

function reset_slider(){
	slider.value = 0;
}

function playsong(){
    track.play();
    Playing_song = true;
    play.innerHTML = '<img src="imgs/pause.png" style="width: 60%;">';
    
    albumArtContainer.classList.add('playing');
    
    if (!isVisualizationInitialized) {
        initializeVisualization();
    }
}

function pausesong(){
	track.pause();
	Playing_song = false;
	play.innerHTML = '<img src="imgs/play.png" style="width: 60%;">';
	
	albumArtContainer.classList.remove('playing');
}

function next_song(){
	if(index_no < All_song.length - 1){
		index_no += 1;
	} else {
		index_no = 0;
	}
	
	load_track(index_no);
	if (Playing_song) {
		playsong();
	}
	
	console.log("Current song index:", index_no);
	barsColors();
}

function previous_song(){
	if(index_no > 0){
		index_no -= 1;
	} else {
		index_no = All_song.length - 1;
	}
	
	load_track(index_no);
	if (Playing_song) {
		playsong();
	}
	
	console.log("Current song index:", index_no);
	barsColors();
}

function change_duration(){
	let slider_position = track.duration * (slider.value / 100);
	track.currentTime = slider_position;
}

function range_slider(){
	let position = 0;
	
	if(!isNaN(track.duration)){
		position = track.currentTime * (100 / track.duration);
		slider.value = position;
		
		let current_minutes = Math.floor(track.currentTime / 60);
		let current_seconds = Math.floor(track.currentTime % 60);
		let total_minutes = Math.floor(track.duration / 60);
		let total_seconds = Math.floor(track.duration % 60);
		
		if (current_seconds < 10) current_seconds = "0" + current_seconds;
		if (total_seconds < 10) total_seconds = "0" + total_seconds;
		
		show_duration.innerHTML = current_minutes + ":" + current_seconds + " / " + total_minutes + ":" + total_seconds;
	}

	if(track.ended){
		next_song();
	}
}

function initializeVisualization() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        audioSource = audioContext.createMediaElementSource(track);
        
        audioSource.connect(analyser);
        audioSource.connect(audioContext.destination);
        
        analyser.fftSize = 256;
        
        createVisualizationBars();
        isVisualizationInitialized = true;
        animateVisualization();
    } catch (error) {
        console.log("Audio visualization not supported:", error);
    }
}

function createVisualizationBars() {
    const NBR_OF_BARS = 66;
    const visualizerContainer = document.querySelector(".visualizer-container");
    
    visualizerContainer.innerHTML = '';
    
    for (let i = 0; i < NBR_OF_BARS; i++) {
        let bar = document.createElement("div");
        bar.setAttribute("id", "bar" + i);
        bar.setAttribute("class", "container_bar");
        bar.setAttribute("style", "background: " + colorBar[index_no]);
        visualizerContainer.appendChild(bar);
    }
}

function animateVisualization() {
    if (!analyser) return;
    
    const NBR_OF_BARS = 66;
    const frequencyData = new Uint8Array(analyser.frequencyBinCount);
    
    function renderFrame() {
        if (!Playing_song) {
            for (let i = 0; i < NBR_OF_BARS; i++) {
                const bar = document.querySelector("#bar" + i);
                if (bar) {
                    bar.style.height = "4px";
                }
            }
            requestAnimationFrame(renderFrame);
            return;
        }
        
        analyser.getByteFrequencyData(frequencyData);
        
        for (let i = 0; i < NBR_OF_BARS; i++) {
            const index = Math.floor((i / NBR_OF_BARS) * frequencyData.length);
            const fd = frequencyData[index];
            const bar = document.querySelector("#bar" + i);
            
            if (bar) {
                const barHeight = Math.max(4, (fd / 255) * 120);
                bar.style.height = barHeight + "px";
            }
        }
        
        requestAnimationFrame(renderFrame);
    }
    
    renderFrame();
}

function barsColors(){
    const NBR_OF_BARS = 66;
    for (let i = 0; i < NBR_OF_BARS; i++) {
        const bar = document.querySelector("#bar" + i);
        if (bar) {
            bar.style.background = colorBar[index_no];
            bar.style.boxShadow = `0 0 5px ${colorBar[index_no].replace('rgb', 'rgba').replace(')', ', 0.3)')}`;
        }
    }
}

play.addEventListener('click', justplay);
next.addEventListener('click', next_song);
previous.addEventListener('click', previous_song);

document.addEventListener('keydown', function(event) {
    switch(event.code) {
        case 'Space':
            event.preventDefault();
            justplay();
            break;
        case 'ArrowRight':
            event.preventDefault();
            next_song();
            break;
        case 'ArrowLeft':
            event.preventDefault();
            previous_song();
            break;
    }
});

document.addEventListener('DOMContentLoaded', function() {
    createVisualizationBars();
});