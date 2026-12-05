"use strict";

/* ================================================================
   НАСТРОЙКИ И СПИСКИ ФАЙЛОВ
   Папки находятся рядом с files_back, поэтому пути начинаются с ../
   ================================================================ */

const PATHS = {
    cards: "../images/cards/",
    backgrounds: "../images/background/",
    musicPhotos: "../images/music_photos/",
    music: "../music/",
    sounds: "../sounds/"
};

const SUITS = ["s", "h", "d", "c"];
const SUIT_NAMES = {
    s: "пики",
    h: "червы",
    d: "бубны",
    c: "трефы"
};
const SUIT_SYMBOLS = {
    s: "♠",
    h: "♥",
    d: "♦",
    c: "♣"
};
const RANK_CODES = {
    1: "a", 11: "j", 12: "q", 13: "k"
};

// Здесь перечислены все изображения фонов из архива.
const BACKGROUNDS = [
    { file: "banch_pavilion_poker.jpg", label: "Беседка покер" },
    { file: "dom_2_0.png", label: "Дом 2(1)" },
    { file: "dom_2_1.png", label: "Дом 2(2)" },
    { file: "poker_table_cloth.jpg", label: "Сукно" },
    { file: "stol_plackart.jpg", label: "Плацкарт" },
    { file: "stone_slab_vesenniy.jpg", label: "Плита на весеньке" },
    { file: "table_svoboda.jpg", label: "Стол на Свободе" }
];

// Для каждой категории указаны обложка и реальные MP3-файлы из архива.
const MUSIC_GENRES = {
    bumer: {
        label: "Бумер",
        image: "bumer_img.jpg",
        tracks: [
            "Сергей_Шнуров_Любовь_и_боль_Из_к_ф_Бумер_.mp3",
            "Сергей_Шнуров_Мобильник_Из_к_ф_Бумер_.mp3",
            "Сергей_Шнуров_Обрыв_Из_к_ф_Бумер_Фильм_второй_1.mp3",
            "Сергей_Шнуров_Осень_Из_к_ф_Бумер_Фильм_второй_.mp3",
            "Сергей_Шнуров_Почти_любовь_Из_к_ф_Бумер_Фильм_второй_.mp3",
            "Сергей_Шнуров_Судьба_Из_к_ф_Бумер_Фильм_второй_.mp3"
        ]
    },
    dubstep: {
        label: "Дабстеп",
        image: "dubstep_img.jpg",
        tracks: ["Sudoverse - NRG (Dipper Bootleg).mp3"]
    },
    frutiger: {
        label: "Фрутигер",
        image: "frutiger_img.jpg",
        tracks: [
            "Scizzie - Aquatic Ambience (YouTube speed).mp3",
            "Secret_Potion,_Lofi_Beats_To_Chill_Study_Sleep_New_Look_Wii_U_Mii.mp3",
            "Takeshi Abo - LEASE.mp3",
            "alyzea - crystal settings.mp3",
            "alyzea - dream island.mp3",
            "alyzea - floating signal.mp3",
            "alyzea - home menu.mp3",
            "alyzea - logged in for hours.mp3",
            "alyzea - lost in the lullaby.mp3",
            "amirthetrash - frutiger aero.mp3"
        ]
    },
    kavkaz: {
        label: "Кавказ",
        image: "kavkaz_img.jpg",
        tracks: [
            "Arkadi Dumikyan - 22 поцелуя.mp3",
            "Айдамир Мугу - Чёрные глаза.mp3",
            "Ваграм Вазян - Любовь и боль.mp3",
            "Ислам Итляшев - Она любила розы.mp3",
            "Ислам_Итляшев_Салам_алейкум_братьям.mp3",
            "Мурат Тхагалегов - Калым.mp3",
            "Мурат_Тхагалегов_Украдёт_и_позовёт.mp3",
            "Ренат Джамилов - А я кайфую.mp3",
            "Роберт Каракетов - Украду.mp3",
            "Рустам Нахушев - Аравай.mp3",
            "Султан Лагучев - Горький вкус.mp3"
        ]
    },
    kazak: {
        label: "Казак",
        image: "kazak_img.png",
        tracks: [
            "Ансамбль_Калина_Молодой_агроном.mp3",
            "Цветень - Плясала.mp3"
        ]
    },
    rap: {
        label: "Рэп",
        image: "rap_img.png",
        tracks: [
            "2Pac feat. Snoop Doggy Dogg - 2 Of Amerikaz Most Wanted.mp3",
            "9 ГРАММ - Плановая.mp3",
            "Chernyshst - Азлк 412.mp3",
            "Dr. Dre feat. Snoop Dogg - Still D.R.E..mp3",
            "Dr. Dre feat. Snoop Dogg - The Next Episode.mp3",
            "Dr.Dre feat Snoop Dogg - Smoke weed every day.mp3",
            "Guf и Баста - Ростов Краснодар.mp3",
            "ILWT_Как_Ипполит_разбил_щщи_Лукашину.mp3",
            "Snoop Dogg Ft. Wiz Khalifa - That.mp3",
            "Tha Dogg Pound - Cali Iz Active.mp3",
            "ZippO - Остаток слов.mp3",
            "дачный.mp3",
            "На сука - У сука.mp3",
            "НКРБК - Душа Запачкана.....mp3",
            "НКРБК - РепЧик Ахтырский.mp3",
            "Помидоры - Smoke (SpEeD uP) (1).mp3",
            "Тимати - Лада Седан.mp3",
            "Ярмак - ТП.mp3"
        ]
    },
    robots: {
        label: "Роботы",
        image: "robots_img.png",
        tracks: [
            "Flying Steps - Breakin' It Down.mp3",
            "Flying Steps - We Are Electric [HQ mix] (1).mp3",
            "Flying Steps - We Are Robotic.mp3",
            "Flying Steps - We Gonna Rock It.mp3"
        ]
    },
    shanson: {
        label: "Шансон",
        image: "shanson_img.jpg",
        tracks: [
            "Бутырка - Запахло весной.mp3",
            "Бутырка - Икона.mp3",
            "Бутырка - Какая Осень в Лагерях.mp3",
            "Бутырка - Шарик.mp3",
            "ВИА_Волга-Волга_-_Поручни_любви.mp3",
            "Группа_Бутырка_Районный_прокурор.mp3",
            "Дмитрий_Василевский_Одинокий_мужичок_за_пятьдесят_.mp3",
            "Ирина_Круг,_Алексей_Брянцев_Как_будто_мы_с_тобой.mp3",
            "Круг Михаил - Исповедь.mp3",
            "Круг Михаил - Приходите в мой дом.mp3",
            "Круг Михаил - Фраер.mp3",
            "Михаил Круг - Магадан.mp3",
            "Михаил_Круг_Владимирский_централ.mp3",
            "Сергей_Трофимов_Дальнобойщик_водила,_шофёр_.mp3",
            "Сергей_Шнуров_Обрыв_Из_к_ф_Бумер_Фильм_второй_1.mp3"
        ]
    }
};

// В архиве для каждого вида звука есть несколько вариантов.
const SOUND_FILES = {
    up_card: ["up_0.mp3", "up_1.mp3", "up_2.mp3", "up_3.mp3", "up_4.mp3", "up_5.mp3", "up_6.mp3"],
    down_card: ["down_0.mp3", "down_1.mp3", "down_2.mp3", "down_3.mp3", "down_4.mp3", "down_5.mp3", "down_6.mp3"],
    shuffle_cards: ["shuffle_0.mp3", "shuffle_1.mp3", "shuffle_2.mp3", "shuffle_3.mp3", "shuffle_4.mp3", "shuffle_5.mp3"]
};

// Значения по умолчанию. Пользователь может менять их ползунками меню.
const DEFAULT_SOUND_VOLUME = 0.30;
const DEFAULT_MUSIC_VOLUME = 0.55;
const RECORDS_KEY = "ah-pasyans-records-v1";
const SETTINGS_KEY = "ah-pasyans-settings-v1";
const MAX_RECORDS = 10;
// Шаг смещения карт в столбце, в пикселях.
const CARD_OVERLAP_DOWN = 18;
const CARD_OVERLAP_UP = 29;

/* ================================================================
   КЛАСС КАРТЫ
   ================================================================ */

class Card {
    constructor(suit, rank, isFaceUp = false) {
        this.suit = suit;
        this.rank = rank;
        this.isFaceUp = isFaceUp;
    }

    getId() {
        const rankCode = RANK_CODES[this.rank] || String(this.rank);
        return rankCode + this.suit;
    }

    getPhoto() {
        return PATHS.cards + this.getId() + ".png";
    }

    isRed() {
        return this.suit === "h" || this.suit === "d";
    }

    getName() {
        const rankNames = {
            1: "Туз", 11: "Валет", 12: "Дама", 13: "Король"
        };
        const rankName = rankNames[this.rank] || String(this.rank);
        return rankName + " " + SUIT_NAMES[this.suit];
    }
}

/* ================================================================
   ПЕРЕМЕННЫЕ ИГРЫ И ЭЛЕМЕНТЫ СТРАНИЦЫ
   ================================================================ */

const foundationsElement = document.getElementById("foundations");
const stockButton = document.getElementById("stockButton");
const stockImage = document.getElementById("stockImage");
const stockCount = document.getElementById("stockCount");
const wasteElement = document.getElementById("wastePile");
const tableauElement = document.getElementById("tableau");
const timerDisplay = document.getElementById("timerDisplay");
const musicGenreLabel = document.getElementById("musicGenreLabel");
const musicStatus = document.getElementById("musicStatus");
const musicToggleButton = document.getElementById("musicToggleButton");
const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalFooter = document.getElementById("modalFooter");
const undoButton = document.getElementById("undoButton");
const autoFinishButton = document.getElementById("autoFinishButton");
const musicVolumeSlider = document.getElementById("musicVolumeSlider");
const soundVolumeSlider = document.getElementById("soundVolumeSlider");
const musicVolumeValue = document.getElementById("musicVolumeValue");
const soundVolumeValue = document.getElementById("soundVolumeValue");

let stock = [];
let waste = [];
let tableau = [];
let foundations = [];
let selectedBack = 0;
let selectedBackground = "poker_table_cloth.jpg";
let selectedGenre = "bumer";
let lastTrackByGenre = {};
let currentTrack = null;
let hasMadeMove = false;
let gameFinished = false;
let gameStartTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let records = loadRecords();
let activePointerDrag = null;
let moveHistory = [];
let autoFinishAttempted = false;
let musicVolume = DEFAULT_MUSIC_VOLUME;
let soundVolume = DEFAULT_SOUND_VOLUME;
const MAX_HISTORY = 300;

const musicPlayer = new Audio();
musicPlayer.preload = "none";
musicPlayer.volume = musicVolume;
musicPlayer.addEventListener("ended", playNextTrack);
musicPlayer.addEventListener("error", () => {
    musicStatus.textContent = "Не удалось загрузить музыку";
});

/* ================================================================
   ОБЩИЕ ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
   ================================================================ */

function randomItem(items) {
    return items[Math.floor(Math.random() * items.length)];
}

function shuffleArray(items) {
    for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
}

function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [hours, minutes, seconds]
        .map(value => String(value).padStart(2, "0"))
        .join(":");
}

function updateTimer() {
    if (!gameFinished && gameStartTime) {
        elapsedTime = Date.now() - gameStartTime;
    }
    timerDisplay.textContent = formatTime(elapsedTime);
}

function safeReadStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.warn("Не удалось прочитать LocalStorage:", error);
        return fallback;
    }
}

function safeWriteStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn("Не удалось сохранить данные в LocalStorage:", error);
    }
}

function loadRecords() {
    const saved = safeReadStorage(RECORDS_KEY, []);
    if (!Array.isArray(saved)) return [];
    return saved
        .filter(item => item && typeof item.name === "string" && Number.isFinite(item.timeMs))
        .sort((a, b) => a.timeMs - b.timeMs)
        .slice(0, MAX_RECORDS);
}

function loadSettings() {
    const saved = safeReadStorage(SETTINGS_KEY, {});
    return saved && typeof saved === "object" ? saved : {};
}

function saveSettings() {
    safeWriteStorage(SETTINGS_KEY, {
        back: selectedBack,
        background: selectedBackground,
        genre: selectedGenre,
        musicVolume,
        soundVolume
    });
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function playSound(type) {
    const files = SOUND_FILES[type];
    if (!files || files.length === 0) return;

    const file = randomItem(files);
    let folder = "";
    if (type === "up_card") folder = "up_card/";
    if (type === "down_card") folder = "down_card/";
    if (type === "shuffle_cards") folder = "shuffle_cards/";

    const sound = new Audio(PATHS.sounds + folder + file);
    sound.volume = soundVolume;
    sound.play().catch(() => {
        // Браузер может запретить звук до первого действия пользователя.
    });
}

function playShutUpSound() {
    const sound = new Audio(PATHS.sounds + "zatknis.mp3");
    sound.volume = soundVolume;
    sound.play().catch(() => {
        // Если браузер запретил звук, игра продолжит работать без эффекта.
    });
}

function updateVolumeControls() {
    musicVolumeSlider.value = String(Math.round(musicVolume * 100));
    soundVolumeSlider.value = String(Math.round(soundVolume * 100));
    musicVolumeValue.textContent = `${Math.round(musicVolume * 100)}%`;
    soundVolumeValue.textContent = `${Math.round(soundVolume * 100)}%`;
    musicPlayer.volume = musicVolume;
}

function setMusicVolume(value) {
    const numericValue = Math.min(100, Math.max(0, Number(value) || 0));
    musicVolume = numericValue / 100;
    musicPlayer.volume = musicVolume;
    musicVolumeValue.textContent = `${numericValue}%`;
    saveSettings();
}

function setSoundVolume(value) {
    const numericValue = Math.min(100, Math.max(0, Number(value) || 0));
    soundVolume = numericValue / 100;
    soundVolumeValue.textContent = `${numericValue}%`;
    saveSettings();
}

function getCardBackPath() {
    return PATHS.cards + "rubashka_" + selectedBack + ".png";
}

function getBackgroundByFile(file) {
    return BACKGROUNDS.find(item => item.file === file) || BACKGROUNDS[0];
}

function applyBackground() {
    document.body.style.backgroundImage = `url("${PATHS.backgrounds}${encodeURI(selectedBackground)}")`;
}


/* ================================================================
   ОТМЕНА ХОДА: сохраняем состояние до каждого действия игрока.
   ================================================================ */

function cloneCard(card) {
    return { suit: card.suit, rank: card.rank, isFaceUp: card.isFaceUp };
}

function clonePile(pile) {
    return pile.map(cloneCard);
}

function saveUndoState() {
    updateTimer();
    moveHistory.push({
        stock: clonePile(stock),
        waste: clonePile(waste),
        tableau: tableau.map(clonePile),
        foundations: foundations.map(clonePile),
        hasMadeMove,
        gameFinished,
        elapsedTime
    });

    if (moveHistory.length > MAX_HISTORY) moveHistory.shift();
    updateActionButtons();
}

function restorePile(pile) {
    return pile.map(card => new Card(card.suit, card.rank, card.isFaceUp));
}

function undoLastMove() {
    if (moveHistory.length === 0) return;

    const state = moveHistory.pop();
    stock = restorePile(state.stock);
    waste = restorePile(state.waste);
    tableau = state.tableau.map(restorePile);
    foundations = state.foundations.map(restorePile);
    hasMadeMove = state.hasMadeMove;
    gameFinished = false;
    elapsedTime = state.elapsedTime;
    gameStartTime = Date.now() - elapsedTime;

    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 250);
    updateTimer();
    closeModal();
    renderGame();
}

function hasHiddenTableauCards() {
    return tableau.some(column => column.some(card => !card.isFaceUp));
}

function updateActionButtons() {
    const autoReady = tableau.length === 7 && !hasHiddenTableauCards() && !gameFinished && !autoFinishAttempted;
    undoButton.hidden = autoReady || moveHistory.length === 0;
    autoFinishButton.hidden = !autoReady;
    undoButton.disabled = moveHistory.length === 0;
}

function getAutoPositionKey() {
    const encode = pile => pile.map(card => card.getId()).join(",");
    return [
        stock.map(card => card.getId()).join(","),
        waste.map(card => card.getId()).join(","),
        ...tableau.map(encode),
        ...foundations.map(encode)
    ].join("|");
}

function autoFinishGame() {
    if (gameFinished || hasHiddenTableauCards()) return;

    saveUndoState();
    let changed = false;
    let safetyCounter = 0;
    let lastNoProgressCycleKey = null;

    while (!gameFinished && safetyCounter < 10000) {
        safetyCounter++;
        let movedCard = false;

        // Сначала проверяем верхнюю карту сброса.
        const wasteTop = waste[waste.length - 1];
        if (wasteTop) {
            const foundationIndex = SUITS.indexOf(wasteTop.suit);
            if (canPlaceOnFoundation(wasteTop, foundationIndex)) {
                foundations[foundationIndex].push(waste.pop());
                playSound("down_card");
                movedCard = true;
                changed = true;
            }
        }

        // Затем верхние карты каждого столбца. Открытые нижние карты
        // становятся доступными после снятия верхней.
        if (!movedCard) {
            for (let columnIndex = 0; columnIndex < tableau.length; columnIndex++) {
                const column = tableau[columnIndex];
                const card = column[column.length - 1];
                if (!card || !card.isFaceUp) continue;

                const foundationIndex = SUITS.indexOf(card.suit);
                if (canPlaceOnFoundation(card, foundationIndex)) {
                    foundations[foundationIndex].push(column.pop());
                    playSound("down_card");
                    movedCard = true;
                    changed = true;
                    break;
                }
            }
        }

        if (movedCard) {
            lastNoProgressCycleKey = null;
            if (foundations.every(pile => pile.length === 13)) break;
            continue;
        }

        // Если в закрытой колоде остались карты, открываем следующую.
        if (stock.length > 0) {
            const card = stock.pop();
            card.isFaceUp = true;
            waste.push(card);
            changed = true;
            continue;
        }

        // Колода закончилась: повторяем проход через сброс.
        if (waste.length > 0) {
            const cycleKey = getAutoPositionKey();
            if (cycleKey === lastNoProgressCycleKey) break;
            lastNoProgressCycleKey = cycleKey;
            stock = waste.reverse();
            waste = [];
            stock.forEach(card => { card.isFaceUp = false; });
            continue;
        }

        break;
    }

    if (!changed) moveHistory.pop();
    autoFinishAttempted = true;
    renderGame();
    checkForWin();
}

/* ================================================================
   СОЗДАНИЕ И НОВАЯ ИГРА
   ================================================================ */

function createDeck() {
    const deck = [];
    for (const suit of SUITS) {
        for (let rank = 1; rank <= 13; rank++) {
            deck.push(new Card(suit, rank, false));
        }
    }
    return shuffleArray(deck);
}

function startNewGame(isFirstStart = false) {
    if (!isFirstStart && hasMadeMove && !gameFinished) {
        const confirmed = window.confirm("Начать новую игру? Текущая партия будет сброшена.");
        if (!confirmed) return;
    }

    if (timerInterval) clearInterval(timerInterval);

    const deck = createDeck();
    tableau = [];
    foundations = SUITS.map(() => []);
    waste = [];

    // Раздаём 1, 2, 3, 4, 5, 6 и 7 карт в семь столбцов.
    for (let columnIndex = 0; columnIndex < 7; columnIndex++) {
        const column = [];
        for (let cardIndex = 0; cardIndex <= columnIndex; cardIndex++) {
            const card = deck.pop();
            card.isFaceUp = cardIndex === columnIndex;
            column.push(card);
        }
        tableau.push(column);
    }

    stock = deck;
    moveHistory = [];
    autoFinishAttempted = false;
    hasMadeMove = false;
    gameFinished = false;
    elapsedTime = 0;
    gameStartTime = Date.now();
    updateTimer();
    timerInterval = setInterval(updateTimer, 250);

    renderGame();
    if (!isFirstStart) playSound("shuffle_cards");
}

/* ================================================================
   ОТРИСОВКА КАРТ И ИГРОВОГО ПОЛЯ
   ================================================================ */

function cardMarkup(card, source, options = {}) {
    const attributes = [`data-source="${source}"`];
    if (source === "column") {
        attributes.push(`data-column-index="${options.columnIndex}"`);
        attributes.push(`data-card-index="${options.cardIndex}"`);
    } else if (source === "foundation") {
        attributes.push(`data-foundation-index="${options.foundationIndex}"`);
    }

    const topStyle = options.top !== undefined ? `style="top:${options.top}px"` : "";
    const faceDownClass = card.isFaceUp ? "" : " face-down";
    // Нативный HTML Drag & Drop отключён: перемещение реализовано через Pointer Events.
    const draggable = "false";
    const imagePath = card.isFaceUp ? card.getPhoto() : getCardBackPath();
    const altText = card.isFaceUp ? card.getName() : "Закрытая карта";

    return `
        <div class="playing-card${faceDownClass}" ${attributes.join(" ")} ${topStyle} draggable="${draggable}" title="${escapeHtml(altText)}">
            <img src="${imagePath}" alt="${escapeHtml(altText)}" draggable="false">
        </div>
    `;
}

function renderFoundations() {
    foundationsElement.innerHTML = foundations.map((pile, index) => {
        const topCard = pile[pile.length - 1];
        const card = topCard
            ? cardMarkup(topCard, "foundation", { foundationIndex: index })
            : `<img src="${PATHS.cards}void.png" alt="Пустая стопка дома">`;
        return `
            <div class="foundation-pile" data-foundation-target="${index}" aria-label="Дом: ${SUIT_NAMES[SUITS[index]]}">
                ${card}
            </div>
        `;
    }).join("");
}

function renderStockAndWaste() {
    if (stock.length > 0) {
        stockImage.src = getCardBackPath();
        stockImage.alt = "Закрытая колода";
        stockButton.disabled = false;
        stockButton.setAttribute("aria-label", "Взять следующую карту из колоды");
    } else if (waste.length > 0) {
        stockImage.src = PATHS.cards + "return_cards.png";
        stockImage.alt = "Вернуть сброс в колоду";
        stockButton.disabled = false;
        stockButton.setAttribute("aria-label", "Вернуть сброшенные карты в колоду");
    } else {
        stockImage.src = PATHS.cards + "void.png";
        stockImage.alt = "Колода пуста";
        stockButton.disabled = true;
        stockButton.setAttribute("aria-label", "Колода пуста");
    }

    stockCount.textContent = stock.length > 0 ? String(stock.length) : "";

    const topWasteCard = waste[waste.length - 1];
    if (topWasteCard) {
        wasteElement.innerHTML = cardMarkup(topWasteCard, "waste");
    } else {
        wasteElement.innerHTML = `<img src="${PATHS.cards}void.png" alt="Пустой сброс">`;
    }
}

function renderTableau() {
    tableauElement.innerHTML = tableau.map((column, columnIndex) => {
        if (column.length === 0) {
            return `
                <div class="tableau-column" data-column-target="${columnIndex}" aria-label="Пустой столбец">
                    <img class="empty-column-image" src="${PATHS.cards}void.png" alt="Пустое место для короля">
                </div>
            `;
        }

        let top = 0;
        const cards = column.map((card, cardIndex) => {
            const markup = cardMarkup(card, "column", {
                columnIndex,
                cardIndex,
                top
            });
            top += card.isFaceUp ? CARD_OVERLAP_UP : CARD_OVERLAP_DOWN;
            return markup;
        }).join("");

        return `
            <div class="tableau-column" data-column-target="${columnIndex}" aria-label="Столбец ${columnIndex + 1}">
                ${cards}
            </div>
        `;
    }).join("");
}

function renderGame() {
    renderFoundations();
    renderStockAndWaste();
    renderTableau();
    updateActionButtons();
}

/* ================================================================
   ДОБОР ИЗ КОЛОДЫ
   ================================================================ */

function drawFromStock() {
    if (gameFinished) return;

    if (stock.length > 0) {
        saveUndoState();
        const card = stock.pop();
        card.isFaceUp = true;
        waste.push(card);
        hasMadeMove = true;
        playSound("up_card");
        renderGame();
        return;
    }

    // Неограниченный повторный проход: возвращаем сброс в закрытую колоду.
    if (waste.length > 0) {
        saveUndoState();
        stock = waste.reverse();
        waste = [];
        stock.forEach(card => { card.isFaceUp = false; });
        hasMadeMove = true;
        playSound("shuffle_cards");
        renderGame();
    }
}

/* ================================================================
   ПЕРЕМЕЩЕНИЕ КАРТ
   ================================================================ */

function sourceFromElement(cardElement) {
    if (!cardElement) return null;
    const source = cardElement.dataset.source;
    if (source === "column") {
        return {
            type: "column",
            columnIndex: Number(cardElement.dataset.columnIndex),
            cardIndex: Number(cardElement.dataset.cardIndex)
        };
    }
    if (source === "waste") return { type: "waste" };
    if (source === "foundation") {
        return {
            type: "foundation",
            foundationIndex: Number(cardElement.dataset.foundationIndex)
        };
    }
    return null;
}

function getCardsFromSource(source) {
    if (!source) return [];
    if (source.type === "column") {
        const pile = tableau[source.columnIndex];
        if (!pile || source.cardIndex < 0 || source.cardIndex >= pile.length) return [];
        const cards = pile.slice(source.cardIndex);
        return cards.every(card => card.isFaceUp) ? cards : [];
    }
    if (source.type === "waste") {
        const card = waste[waste.length - 1];
        return card ? [card] : [];
    }
    if (source.type === "foundation") {
        const pile = foundations[source.foundationIndex];
        const card = pile && pile[pile.length - 1];
        return card ? [card] : [];
    }
    return [];
}

function removeCardsFromSource(source) {
    if (source.type === "column") {
        const removed = tableau[source.columnIndex].splice(source.cardIndex);
        const remainingTop = tableau[source.columnIndex][tableau[source.columnIndex].length - 1];
        if (remainingTop && !remainingTop.isFaceUp) {
            remainingTop.isFaceUp = true;
            playSound("up_card");
        }
        return removed;
    }
    if (source.type === "waste") {
        return [waste.pop()];
    }
    if (source.type === "foundation") {
        return [foundations[source.foundationIndex].pop()];
    }
    return [];
}

function canPlaceOnColumn(card, targetColumnIndex) {
    const target = tableau[targetColumnIndex];
    if (!target) return false;
    if (target.length === 0) return card.rank === 13;

    const targetTop = target[target.length - 1];
    return targetTop.isFaceUp && targetTop.rank === card.rank + 1 && targetTop.isRed() !== card.isRed();
}

function moveToColumn(source, targetColumnIndex) {
    if (gameFinished || !source || source.type === "column" && source.columnIndex === targetColumnIndex) return false;

    const movingCards = getCardsFromSource(source);
    if (movingCards.length === 0) return false;

    const firstCard = movingCards[0];
    if (!canPlaceOnColumn(firstCard, targetColumnIndex)) return false;

    saveUndoState();
    const removed = removeCardsFromSource(source);
    tableau[targetColumnIndex].push(...removed);
    hasMadeMove = true;
    playSound("down_card");
    renderGame();
    checkForWin();
    return true;
}

function canPlaceOnFoundation(card, foundationIndex) {
    const target = foundations[foundationIndex];
    if (!target) return false;

    if (target.length === 0) {
        return card.rank === 1 && card.suit === SUITS[foundationIndex];
    }

    const topCard = target[target.length - 1];
    return card.suit === topCard.suit && card.rank === topCard.rank + 1;
}

function moveToFoundation(source, foundationIndex) {
    if (gameFinished || !source) return false;
    if (source.type === "foundation") return false;

    const movingCards = getCardsFromSource(source);
    if (movingCards.length !== 1) return false;

    if (source.type === "column") {
        const sourcePile = tableau[source.columnIndex];
        if (source.cardIndex !== sourcePile.length - 1) return false;
    }

    const card = movingCards[0];
    if (!canPlaceOnFoundation(card, foundationIndex)) return false;

    saveUndoState();
    const removed = removeCardsFromSource(source);
    foundations[foundationIndex].push(removed[0]);
    hasMadeMove = true;
    playSound("down_card");
    renderGame();
    checkForWin();
    return true;
}

function tryAutoMoveToFoundation(source) {
    for (let index = 0; index < foundations.length; index++) {
        if (moveToFoundation(source, index)) return true;
    }
    return false;
}

/* ================================================================
   ПЕРЕТАСКИВАНИЕ ЧЕРЕЗ POINTER EVENTS И ДВОЙНОЙ ЩЕЛЧОК

   Здесь не используется нативный HTML Drag & Drop браузера.
   Это позволяет избежать исчезающего drag-preview в полноэкранном
   режиме и даёт одинаковое поведение в разных браузерах.
   ================================================================ */

function getDragSourceElements(source) {
    if (!source) return [];

    if (source.type === "column") {
        return Array.from(
            tableauElement.querySelectorAll(
                `.playing-card[data-source="column"][data-column-index="${source.columnIndex}"]`
            )
        ).filter(element =>
            Number(element.dataset.cardIndex) >= source.cardIndex
        );
    }

    if (source.type === "waste") {
        const card = wasteElement.querySelector('.playing-card[data-source="waste"]');
        return card ? [card] : [];
    }

    if (source.type === "foundation") {
        const card = foundationsElement.querySelector(
            `.playing-card[data-source="foundation"][data-foundation-index="${source.foundationIndex}"]`
        );
        return card ? [card] : [];
    }

    return [];
}


function beginPointerDrag(drag, pointerX, pointerY) {
    const sourceElements = getDragSourceElements(drag.source);

    if (sourceElements.length === 0) return false;

    const firstRect = sourceElements[0].getBoundingClientRect();
    const preview = document.createElement("div");
    preview.className = "drag-preview";
    preview.style.left = `${pointerX - drag.offsetX}px`;
    preview.style.top = `${pointerY - drag.offsetY}px`;
    preview.style.width = `${firstRect.width}px`;

    let previewHeight = firstRect.height;

    sourceElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const clone = element.cloneNode(true);

        clone.classList.remove("dragging");
        clone.removeAttribute("draggable");
        clone.removeAttribute("data-source");
        clone.removeAttribute("data-column-index");
        clone.removeAttribute("data-card-index");
        clone.removeAttribute("data-foundation-index");

        clone.style.position = "absolute";
        clone.style.left = "0";
        clone.style.top = `${rect.top - firstRect.top}px`;
        clone.style.width = `${rect.width}px`;
        clone.style.maxWidth = "none";
        clone.style.height = `${rect.height}px`;
        clone.style.opacity = "1";
        clone.style.pointerEvents = "none";

        previewHeight = Math.max(
            previewHeight,
            rect.bottom - firstRect.top
        );

        preview.appendChild(clone);
    });

    preview.style.height = `${previewHeight}px`;
    document.body.appendChild(preview);

    sourceElements.forEach(element => element.classList.add("dragging"));

    drag.sourceElements = sourceElements;
    drag.preview = preview;
    drag.started = true;

    // Звук воспроизводится один раз — когда пользователь действительно начал тащить.
    playSound("up_card");

    return true;
}


function handlePointerDown(event) {
    if (gameFinished || event.button !== 0 || activePointerDrag) return;

    const cardElement = event.target.closest(".playing-card");

    if (!cardElement || cardElement.classList.contains("face-down")) {
        return;
    }

    const source = sourceFromElement(cardElement);
    const cards = getCardsFromSource(source);

    if (!source || cards.length === 0) return;

    const rect = cardElement.getBoundingClientRect();

    activePointerDrag = {
        pointerId: event.pointerId,
        source,
        startX: event.clientX,
        startY: event.clientY,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top,
        started: false,
        preview: null,
        sourceElements: []
    };

    // Нативное перетаскивание отключено через draggable="false" и CSS.
    // Не отменяем pointerdown: так сохраняется обычный dblclick для автопереноса.
}


function handlePointerMove(event) {
    const drag = activePointerDrag;

    if (!drag || event.pointerId !== drag.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;

    // Небольшой порог отличает обычный клик от перетаскивания.
    if (!drag.started && Math.hypot(deltaX, deltaY) < 4) return;

    if (!drag.started) {
        if (!beginPointerDrag(drag, event.clientX, event.clientY)) {
            activePointerDrag = null;
            return;
        }
    }

    event.preventDefault();

    drag.preview.style.left = `${event.clientX - drag.offsetX}px`;
    drag.preview.style.top = `${event.clientY - drag.offsetY}px`;

    document.querySelectorAll(".drag-over").forEach(element => {
        element.classList.remove("drag-over");
    });

    // У preview стоит pointer-events:none, поэтому здесь видна цель под ним.
    const elementUnderPointer = document.elementFromPoint(
        event.clientX,
        event.clientY
    );

    const target = elementUnderPointer
        ? elementUnderPointer.closest(".tableau-column, .foundation-pile")
        : null;

    if (target) target.classList.add("drag-over");
}


function finishPointerDrag(event, shouldDrop = true) {
    const drag = activePointerDrag;

    if (!drag || (event && event.pointerId !== drag.pointerId)) return;

    let target = null;

    if (shouldDrop && drag.started && event) {
        const elementUnderPointer = document.elementFromPoint(
            event.clientX,
            event.clientY
        );

        target = elementUnderPointer
            ? elementUnderPointer.closest(".tableau-column, .foundation-pile")
            : null;
    }

    // Сначала убираем визуальный preview и подсветку.
    if (drag.preview) drag.preview.remove();

    drag.sourceElements.forEach(element => {
        element.classList.remove("dragging");
    });

    document.querySelectorAll(".drag-over").forEach(element => {
        element.classList.remove("drag-over");
    });

    activePointerDrag = null;

    // Затем выполняем игровой ход. Исходная карта ещё не удалена из массивов.
    if (target && drag.started) {
        if (target.classList.contains("tableau-column")) {
            moveToColumn(
                drag.source,
                Number(target.dataset.columnTarget)
            );
        } else if (target.classList.contains("foundation-pile")) {
            moveToFoundation(
                drag.source,
                Number(target.dataset.foundationTarget)
            );
        }
    }
}


function handlePointerUp(event) {
    finishPointerDrag(event, true);
}


function handlePointerCancel(event) {
    finishPointerDrag(event, false);
}


function handleDoubleClick(event) {
    const cardElement = event.target.closest(".playing-card");

    if (
        !cardElement ||
        cardElement.classList.contains("face-down") ||
        gameFinished
    ) {
        return;
    }

    const source = sourceFromElement(cardElement);

    if (source && source.type !== "foundation") {
        tryAutoMoveToFoundation(source);
    }
}

/* ================================================================
   ПОБЕДА И ТАБЛИЦА РЕКОРДОВ
   ================================================================ */

function checkForWin() {
    if (foundations.every(pile => pile.length === 13)) {
        finishGame();
    }
}

function finishGame() {
    if (gameFinished) return;
    gameFinished = true;
    elapsedTime = Date.now() - gameStartTime;
    if (timerInterval) clearInterval(timerInterval);
    updateTimer();
    updateActionButtons();

    records = loadRecords();
    const qualifies = records.length < MAX_RECORDS || elapsedTime < records[records.length - 1].timeMs;
    showVictoryModal(qualifies);
}

function showVictoryModal(qualifies) {
    modalTitle.textContent = "Пасьянс собран!";
    modalBody.innerHTML = `
        <p>Поздравляем! Все 52 карты собраны в доме.</p>
        <div class="victory-time">${formatTime(elapsedTime)}</div>
        ${qualifies ? `
            <p class="modal-note">Твоё время входит в десятку лучших. Введи имя для таблицы рекордов.</p>
            <label class="record-name-label">
                Имя игрока
                <input id="recordNameInput" class="record-name-input" type="text" maxlength="20" autocomplete="name" placeholder="Например, Игрок" value="Игрок">
            </label>
        ` : `
            <p class="modal-note">Отличная партия! Но в этот раз время не попало в десятку лучших результатов.</p>
        `}
    `;
    modalFooter.innerHTML = qualifies
        ? `<button class="modal-action-button" type="button" data-action="close-modal">Позже</button>
           <button class="modal-action-button primary" type="button" data-action="save-record">Сохранить результат</button>`
        : `<button class="modal-action-button" type="button" data-action="close-modal">Закрыть</button>
           <button class="modal-action-button primary" type="button" data-action="new-game">Новая игра</button>`;
    openModal();

    if (qualifies) {
        const input = document.getElementById("recordNameInput");
        if (input) {
            input.focus();
            input.select();
        }
    }
}

function saveCurrentRecord() {
    const input = document.getElementById("recordNameInput");
    const name = input && input.value.trim() ? input.value.trim() : "Игрок";

    records.push({
        name: name.slice(0, 20),
        timeMs: elapsedTime,
        createdAt: Date.now()
    });
    records.sort((a, b) => a.timeMs - b.timeMs || a.createdAt - b.createdAt);
    records = records.slice(0, MAX_RECORDS);
    safeWriteStorage(RECORDS_KEY, records);
    openRecordsModal("Результат сохранён в таблицу рекордов.");
}

function renderRecordsTable() {
    if (records.length === 0) {
        return `<div class="records-empty">Пока нет завершённых побед. Собери все 52 карты, чтобы попасть в таблицу.</div>`;
    }

    const rows = records.map((record, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${escapeHtml(record.name)}</td>
            <td>${formatTime(record.timeMs)}</td>
        </tr>
    `).join("");

    return `
        <table class="records-table">
            <thead><tr><th>Место</th><th>Игрок</th><th>Время</th></tr></thead>
            <tbody>${rows}</tbody>
        </table>
    `;
}

function openRecordsModal(note = "Рекорды хранятся в LocalStorage этого браузера.") {
    records = loadRecords();
    modalTitle.textContent = "Таблица рекордов";
    modalBody.innerHTML = `<p class="modal-note">${escapeHtml(note)}</p>${renderRecordsTable()}`;
    modalFooter.innerHTML = `<button class="modal-action-button" type="button" data-action="close-modal">Закрыть</button>`;
    openModal();
}

/* ================================================================
   НАСТРОЙКИ: МУЗЫКА, РУБАШКИ И ФОН
   ================================================================ */

function openMusicPicker() {
    modalTitle.textContent = "Выбери жанр музыки";
    modalBody.innerHTML = `
        <p class="modal-note">После выбора жанра музыка начнёт играть. Следующие композиции будут выбираться случайно.</p>
        <div class="option-grid">
            ${Object.entries(MUSIC_GENRES).map(([key, genre]) => `
                <button class="option-card${key === selectedGenre ? " selected" : ""}" type="button" data-select-genre="${key}">
                    <img class="genre-image" src="${PATHS.musicPhotos}${genre.image}" alt="${escapeHtml(genre.label)}">
                    <span class="option-name">${escapeHtml(genre.label)}</span>
                </button>
            `).join("")}
        </div>
    `;
    modalFooter.innerHTML = `<button class="modal-action-button" type="button" data-action="close-modal">Закрыть</button>`;
    openModal();
}

function openBackPicker() {
    modalTitle.textContent = "Выбери рубашку карт";
    modalBody.innerHTML = `
        <p class="modal-note">Выбранная рубашка будет использоваться для всех закрытых карт.</p>
        <div class="option-grid">
            ${[0, 1, 2].map(number => `
                <button class="option-card${number === selectedBack ? " selected" : ""}" type="button" data-select-back="${number}">
                    <img class="back-image" src="${PATHS.cards}rubashka_${number}.png" alt="Рубашка ${number + 1}">
                    <span class="option-name">Вариант ${number + 1}</span>
                </button>
            `).join("")}
        </div>
    `;
    modalFooter.innerHTML = `<button class="modal-action-button" type="button" data-action="close-modal">Закрыть</button>`;
    openModal();
}

function openBackgroundPicker() {
    modalTitle.textContent = "Выбери фон стола";
    modalBody.innerHTML = `
        <p class="modal-note">Фон применяется сразу и запоминается для следующего запуска.</p>
        <div class="option-grid">
            ${BACKGROUNDS.map(background => `
                <button class="option-card${background.file === selectedBackground ? " selected" : ""}" type="button" data-select-background="${escapeHtml(background.file)}">
                    <img class="background-image" src="${PATHS.backgrounds}${encodeURI(background.file)}" alt="${escapeHtml(background.label)}">
                    <span class="option-name">${escapeHtml(background.label)}</span>
                </button>
            `).join("")}
        </div>
    `;
    modalFooter.innerHTML = `<button class="modal-action-button" type="button" data-action="close-modal">Закрыть</button>`;
    openModal();
}

function selectMusicGenre(genreKey) {
    if (!MUSIC_GENRES[genreKey]) return;
    selectedGenre = genreKey;
    musicGenreLabel.textContent = MUSIC_GENRES[selectedGenre].label;
    saveSettings();
    currentTrack = null;
    playNextTrack();
}

function playNextTrack() {
    const genre = MUSIC_GENRES[selectedGenre];
    if (!genre || genre.tracks.length === 0) return;

    let availableTracks = genre.tracks;
    const previousTrack = lastTrackByGenre[selectedGenre];
    if (genre.tracks.length > 1 && previousTrack) {
        availableTracks = genre.tracks.filter(track => track !== previousTrack);
    }

    currentTrack = randomItem(availableTracks);
    lastTrackByGenre[selectedGenre] = currentTrack;
    musicPlayer.src = PATHS.music + selectedGenre + "/" + encodeURIComponent(currentTrack);
    musicPlayer.volume = musicVolume;
    musicPlayer.play().then(() => {
        musicStatus.textContent = "Играет: " + MUSIC_GENRES[selectedGenre].label;
        musicToggleButton.textContent = "Выключить музыку";
    }).catch(() => {
        musicStatus.textContent = "Нажми «Включить музыку»";
        musicToggleButton.textContent = "Включить музыку";
    });
}

function toggleMusic() {
    if (musicPlayer.paused) {
        if (!musicPlayer.src) {
            playNextTrack();
            return;
        }
        musicPlayer.play().then(() => {
            musicStatus.textContent = "Играет: " + MUSIC_GENRES[selectedGenre].label;
            musicToggleButton.textContent = "Выключить музыку";
        }).catch(() => {
            musicStatus.textContent = "Не удалось включить музыку";
            console.warn("Не запустилас песня: " + selectedGenre);
        });
    } else {
        musicPlayer.pause();
        playShutUpSound();
        musicStatus.textContent = "Музыка на паузе";
        musicToggleButton.textContent = "Включить музыку";
    }
}

/* ================================================================
   МОДАЛЬНЫЕ ОКНА И ОБРАБОТЧИКИ КНОПОК
   ================================================================ */

function openModal() {
    modalOverlay.classList.remove("hidden");
    modalOverlay.setAttribute("aria-hidden", "false");
}

function closeModal() {
    modalOverlay.classList.add("hidden");
    modalOverlay.setAttribute("aria-hidden", "true");
}

function handleMenuAction(action) {
    if (action === "open-music") openMusicPicker();
    if (action === "open-backs") openBackPicker();
    if (action === "open-backgrounds") openBackgroundPicker();
    if (action === "open-records") openRecordsModal();
    if (action === "toggle-music") toggleMusic();
    if (action === "undo-move") undoLastMove();
    if (action === "auto-finish") autoFinishGame();
    if (action === "close-modal") closeModal();
    if (action === "save-record") saveCurrentRecord();
    if (action === "new-game") {
        closeModal();
        startNewGame();
    }
}

/* ================================================================
   СОБЫТИЯ
   ================================================================ */

stockButton.addEventListener("click", drawFromStock);
document.getElementById("newGameButton").addEventListener("click", () => startNewGame());
musicVolumeSlider.addEventListener("input", event => setMusicVolume(event.target.value));
soundVolumeSlider.addEventListener("input", event => setSoundVolume(event.target.value));

[tableauElement, foundationsElement, wasteElement].forEach(element => {
    element.addEventListener("pointerdown", handlePointerDown);
    element.addEventListener("dblclick", handleDoubleClick);
});

// Движение и отпускание отслеживаем на документе, чтобы не потерять карту,
// даже если курсор вышел за пределы исходного столбца или карточки.
document.addEventListener("pointermove", handlePointerMove, { passive: false });
document.addEventListener("pointerup", handlePointerUp);
document.addEventListener("pointercancel", handlePointerCancel);
window.addEventListener("blur", () => finishPointerDrag(null, false));

// Клик по кнопкам меню.
document.querySelector(".side-menu").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (button) handleMenuAction(button.dataset.action);
});

// Клик по вариантам внутри модального окна.
modalBody.addEventListener("click", event => {
    const genreButton = event.target.closest("[data-select-genre]");
    if (genreButton) {
        selectMusicGenre(genreButton.dataset.selectGenre);
        closeModal();
        return;
    }

    const backButton = event.target.closest("[data-select-back]");
    if (backButton) {
        selectedBack = Number(backButton.dataset.selectBack);
        saveSettings();
        renderGame();
        closeModal();
        return;
    }

    const backgroundButton = event.target.closest("[data-select-background]");
    if (backgroundButton) {
        selectedBackground = backgroundButton.dataset.selectBackground;
        applyBackground();
        saveSettings();
        closeModal();
    }
});

modalFooter.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (button) handleMenuAction(button.dataset.action);
});

document.getElementById("modalCloseButton").addEventListener("click", closeModal);
modalOverlay.addEventListener("click", event => {
    if (event.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modalOverlay.classList.contains("hidden")) closeModal();
});

/* ================================================================
   ПЕРВЫЙ ЗАПУСК
   ================================================================ */

(function initializeGame() {
    const settings = loadSettings();
    selectedBack = Number.isInteger(settings.back) && settings.back >= 0 && settings.back <= 2
        ? settings.back : 0;
    selectedBackground = BACKGROUNDS.some(item => item.file === settings.background)
        ? settings.background : randomItem(BACKGROUNDS).file;
    selectedGenre = MUSIC_GENRES[settings.genre] ? settings.genre : "bumer";
    musicVolume = Number.isFinite(settings.musicVolume)
        ? Math.min(1, Math.max(0, settings.musicVolume))
        : DEFAULT_MUSIC_VOLUME;
    soundVolume = Number.isFinite(settings.soundVolume)
        ? Math.min(1, Math.max(0, settings.soundVolume))
        : DEFAULT_SOUND_VOLUME;

    musicGenreLabel.textContent = MUSIC_GENRES[selectedGenre].label;
    updateVolumeControls();
    applyBackground();
    startNewGame(true);
})();
