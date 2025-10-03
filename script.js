const gameBoard = document.getElementById('game-board');
const shuffleButton = document.getElementById('shuffle-button');

let tiles = [];
const emptyTile = { row: 2, col: 2 };

function createTiles() {
  gameBoard.innerHTML = '';
  tiles = [];
  for (let i = 0; i < 9; i++) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const tile = document.createElement('div');
    tile.classList.add('tile');
    tile.dataset.row = row;
    tile.dataset.col = col;
    if (i === 8) {
      tile.classList.add('empty');
      emptyTile.row = row;
      emptyTile.col = col;
    } else {
      tile.textContent = i + 1;
    }
    tile.addEventListener('click', handleTileClick);
    gameBoard.appendChild(tile);
    tiles.push(tile);
  }
}

function handleTileClick(event) {
  const clickedTile = event.target;
  const row = parseInt(clickedTile.dataset.row);
  const col = parseInt(clickedTile.dataset.col);

  if (isAdjacent(row, col, emptyTile.row, emptyTile.col)) {
    swapTiles(clickedTile, tiles[emptyTile.row * 3 + emptyTile.col]);
    emptyTile.row = row;
    emptyTile.col = col;
    checkWin();
  }
}

function isAdjacent(row1, col1, row2, col2) {
  return (Math.abs(row1 - row2) === 1 && col1 === col2) || (Math.abs(col1 - col2) === 1 && row1 === row2);
}

function swapTiles(tile1, tile2) {
  const tempText = tile1.textContent;
  tile1.textContent = tile2.textContent;
  tile2.textContent = tempText;

  const tempClass = tile1.className;
  tile1.className = tile2.className;
  tile2.className = tempClass;
}

function shuffle() {
  for (let i = 0; i < 1000; i++) {
    const neighbors = [];
    if (emptyTile.row > 0) neighbors.push({ row: emptyTile.row - 1, col: emptyTile.col });
    if (emptyTile.row < 2) neighbors.push({ row: emptyTile.row + 1, col: emptyTile.col });
    if (emptyTile.col > 0) neighbors.push({ row: emptyTile.row, col: emptyTile.col - 1 });
    if (emptyTile.col < 2) neighbors.push({ row: emptyTile.row, col: emptyTile.col + 1 });

    const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
    swapTiles(tiles[randomNeighbor.row * 3 + randomNeighbor.col], tiles[emptyTile.row * 3 + emptyTile.col]);
    emptyTile.row = randomNeighbor.row;
    emptyTile.col = randomNeighbor.col;
  }
}

function checkWin() {
  for (let i = 0; i < 8; i++) {
    if (tiles[i].textContent != i + 1) {
      return;
    }
  }
  setTimeout(() => alert('You win!'), 100);
}

shuffleButton.addEventListener('click', () => {
  createTiles();
  shuffle();
});

createTiles();
shuffle();