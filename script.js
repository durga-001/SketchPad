const container = document.querySelector("#container");
const resize = document.querySelector("#resize");

function createGrid(squareperside){
    container.innerHTML = "";
    container.style.gridTemplateColumns = 'repeat(${squareperside}, 1fr)';
    container.style.gridTemplateRows = 'repeat(${squareperside}, 1fr)'

    for(let i=0; i<squareperside*squareperside; i++){
        const square = document.querySelector('div');
        square.classList.add('square');
        square.dataset.darkness = 0;

        square.addEventListeners('mouseover', ()=>{
            
        })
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