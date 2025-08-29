import StartGame from './game/main';

let gameCanvas!: HTMLElement| HTMLCanvasElement | null;



document.addEventListener('DOMContentLoaded', () => {
    gameCanvas = document.getElementById('gameCanvas');    
    const gameStartDiv = document.querySelector<HTMLDivElement>("#gameStartDiv")
    const gameStartBtn = document.querySelector("#gameStartBtn")
    const gameEndDiv = document.querySelector<HTMLDivElement>("#gameEndDiv")
    const gameWinLoseSpan = document.querySelector("#gameWinLoseSpan")
    const gameEndScoreSpan = document.querySelector("#gameEndScoreSpan")
    
    if(!gameCanvas)
        throw new Error("Canvas not found");
    if(!(gameCanvas instanceof HTMLCanvasElement))
        throw new Error("The element is not canvas");
    let game = StartGame(gameCanvas);


    game.events.on('ready', () => {
        let scene = game.scene.getScene('scene-game');

        scene.events.on('game-over', ({result}: {result: {win: boolean, score: number}}) => {
            console.log(gameEndDiv);
            gameEndDiv!.style.display= "flex";
            gameEndScoreSpan!.textContent = result.score.toString();
            if(result.score >= 10){
                gameWinLoseSpan!.textContent = "Win! 😍"
            }else{
                gameEndScoreSpan!.textContent = "Lose! 👎"
            }
        });
    })

    gameStartBtn!.addEventListener('click', () => {
        gameStartDiv!.style.display = "none";
        game.scene.resume('scene-game');
    })


});