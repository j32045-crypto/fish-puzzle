let currentGrid = 3;
let currentImg = '04.jpg';
let pieces = [];

function setGrid(n) {
    currentGrid = n;
    playSound('sound-click');
}

function selectImage(img) {
    currentImg = img;
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    playSound('sound-click');
}

function playSound(id) {
    const sound = document.getElementById(id);
    sound.currentTime = 0;
    sound.play();
}

function startGame() {
    const board = document.getElementById('puzzle-board');
    board.innerHTML = '';
    board.style.gridTemplateColumns = `repeat(${currentGrid}, 1fr)`;
    
    pieces = [];
    let totalPieces = currentGrid * currentGrid;

    // 建立拼圖塊順序陣列
    for (let i = 0; i < totalPieces; i++) {
        pieces.push(i);
    }

    // 洗牌 (Shuffle)
    pieces.sort(() => Math.random() - 0.5);

    pieces.forEach((pos, index) => {
        const piece = document.createElement('div');
        piece.className = 'puzzle-piece';
        
        // 計算原始圖片的座標
        const row = Math.floor(pos / currentGrid);
        const col = pos % currentGrid;
        const size = 450 / currentGrid;

        piece.style.backgroundImage = `url(${currentImg})`;
        piece.style.backgroundPosition = `-${col * size}px -${row * size}px`;
        piece.dataset.correctPos = pos;
        piece.dataset.currentIdx = index;

        piece.onclick = () => swapPiece(piece);
        board.appendChild(piece);
    });
}

// 簡單的點擊交換邏輯 (可視需求改為滑動式)
let selectedPiece = null;

function swapPiece(piece) {
    playSound('sound-click');
    if (!selectedPiece) {
        selectedPiece = piece;
        piece.style.outline = "3px solid #ffb74d";
        piece.style.zIndex = "10";
    } else {
        // 交換背景位置與正確位置屬性
        const tempBG = piece.style.backgroundPosition;
        const tempPos = piece.dataset.correctPos;

        piece.style.backgroundPosition = selectedPiece.style.backgroundPosition;
        piece.dataset.correctPos = selectedPiece.dataset.correctPos;

        selectedPiece.style.backgroundPosition = tempBG;
        selectedPiece.dataset.correctPos = tempPos;

        selectedPiece.style.outline = "none";
        selectedPiece = null;
        
        checkWin();
    }
}

function checkWin() {
    const allPieces = document.querySelectorAll('.puzzle-piece');
    let win = true;
    allPieces.forEach((p, idx) => {
        // 這裡判斷邏輯可根據需求調整，簡化版判斷 dataset
        // 實務上需檢查當前背景是否符合原始位置
    });
    // 如果成功，觸發 playSound('sound-win');
}