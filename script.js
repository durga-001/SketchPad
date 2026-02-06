const container = document.querySelector("#container");
const resize = document.querySelector("#resize");

function createGrid(squareperside){
    container.innerHTML = "";
    container.style.gridTemplateColumns = `repeat(${squareperside}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${squareperside}, 1fr)`;

    for(let i=0; i<squareperside*squareperside; i++){
        const square = document.createElement('div');
        square.classList.add('square');
        square.dataset.darkness = 0;

        square.addEventListener('mouseover', ()=>{
            let darkness = Number(square.dataset.darkness);

            if(darkness === 0){
                const {r,g,b} = getRandomColor();
                square.dataset.r = r;
                square.dataset.g = g;
                square.dataset.b = b;
            }

            if(darkness < 10){
                darkness++;
                square.dataset.darkness = darkness;

                const r = square.dataset.r;
                const g = square.dataset.g;
                const b = square.dataset.b;

                const shade = 1-(darkness*0.1);
                square.style.backgroundColor = `rgb(${r*shade}, ${g*shade}, ${b*shade})`;
            }
        });
        container.appendChild(square);
    }
}

createGrid(16);

resize.addEventListener('click', ()=>{
    let userInput = prompt('Enter squares per side (max:100): ');
    userInput = Number(userInput)

    if(isNaN(userInput) || userInput < 1){
        alert('Please enter a valid number')
        return;
    }

    if(userInput > 100){
        alert('Max allowed is 100. Setting to 100');
        userInput = 100;
    }
    createGrid(userInput);
})

function getRandomColor () {
    const r =Math.floor(Math.random()*256);
    const g =Math.floor(Math.random()*256);
    const b =Math.floor(Math.random()*256);
    return {r, g, b};
}