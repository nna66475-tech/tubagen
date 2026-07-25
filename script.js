const scenario = [
    { speaker: "榎田", text: "（大村くんと仲良くなりたい…）" },
    { speaker: "榎田", text: "（なぜかいつも彼とうまく話せない）" },
    { speaker: "榎田", text: "（誰かがカンペを出してくれたらいいのに………）" },
    { mission: "カンペを出そう！" },
    { speaker: "榎田", text: "大村くん、今日は何をしていたんですか" },
    { speaker: "田辺", text: "何って………、なぜそんなこと話さねばならないんだ", img: "tujou_ake.PNG" },
    { speaker: "榎田", text: "…………" },
    { 
        choices: [
            {
                text: "知りたいから",
                next: [
                    { speaker: "榎田", text: "知りたいからです" },
                    { speaker: "田辺", text: "……気持ち悪いやつだな。", img: "tujou_ake.PNG", pts: 10 }
                ]
            },
            {
                text: "なんとなく",
                next: [
                    { speaker: "榎田", text: "なんとなく、です" },
                    { speaker: "田辺", text: "フッ…なんだそれ", img: "wara.PNG", pts: 15 }
                ]
            },
            {
                text: "何もしてなさそうだから",
                next: [
                    { speaker: "榎田", text: "何もしてなさそうだからです" },
                    { speaker: "田辺", text: "は？舐めてるのか？", img: "tujou_ake.PNG", pts: 0 }
                ]
            }
        ]
    },
    { speaker: "田辺", text: "……普通に仕事だ。見ればわかるだろ。", img: "tujou_ake.PNG" },
    { speaker: "榎田", text: "（最初からそういえばいいのに……）" },
    { speaker: "榎田", text: "では、仕事では何をしているんですか。" },
    { speaker: "榎田", text: "あまり、刑事の仕事をしている大村くんが想像つかないというか……" },
    { speaker: "田辺", text: "馬鹿にしているのか？", img: "tujou_ake.PNG" },
    { speaker: "田辺", text: "捜査がメインだが、たまに容疑者の取り調べもする", img: "tujou_ake.PNG" },
    { speaker: "田辺", text: "アイツらをビビらせて情報を吐かせるのが、実に笑える", img: "wara.PNG" },
    { speaker: "田辺", text: "なんでかあんまり回ってこないがな", img: "tujou_toji.PNG" },
    { speaker: "榎田", text: "（やはり性格が悪い……）" },
    { speaker: "田辺", text: "お前にもしてやろうか？尋問" },
    {
        choices: [
            {
                text: "遠慮する",
                next: [
                    { speaker: "榎田", text: "遠慮しておきます" },
                    { speaker: "田辺", text: "遠慮するなよ", img: "tujou_ake.PNG" },
                    { speaker: "榎田", text: "尋問ではなく、普通のお話で大丈夫です" },
                    { speaker: "田辺", text: "尋問の方が面白いんだけどな", img: "tujou_ake.PNG", pts: 5 }
                ]
            },
            {
                text: "お願いします",
                next: [
                    { speaker: "榎田", text: "お願いします" },
                    { speaker: "田辺", text: "は？", img: "o%3F.PNG" },
                    { speaker: "榎田", text: "見せてもらえるんですよね、実際に" },
                    { speaker: "田辺", text: "見せるというか、お前にするんだぞ", img: "tujou_ake.PNG" },
                    { speaker: "榎田", text: "……お願いします" },
                    { speaker: "田辺", text: "マゾだったんだな、お前", pts: 10 }
                ]
            },
            {
                text: "実際に見たい",
                next: [
                    { speaker: "榎田", text: "実際に見たいです" },
                    { speaker: "田辺", text: "実際の尋問を？お前が？", img: "tujou_ake.PNG" },
                    { speaker: "榎田", text: "はい" },
                    { speaker: "田辺", text: "無理だと思うぞ", img: "tujou_toji.PNG" },
                    { speaker: "田辺", text: "一般人は見れないからな", img: "tujou_ake.PNG" },
                    { speaker: "榎田", text: "そうですか……" },
                    { speaker: "田辺", text: "だからお前にしてやるって", img: "doya.PNG" },
                    { speaker: "榎田", text: "結構です", pts: 5 }
                ]
            }
        ]
    },
    { speaker: "田辺", text: "そろそろ家だな", img: "tujou_toji.PNG" },
    { speaker: "榎田", text: "毎日送っていただきありがとうございます" },
    { speaker: "榎田", text: "……しかし、生徒があのおじさん誰と騒ぎますので、あまり校門前で仁王立ちするのはちょっと……" },
    { speaker: "田辺", text: "ふん、俺の勝手だろ", img: "tujou_toji.PNG" },
    { speaker: "榎田", text: "そろそろ近隣住民の方にも通報されますので" },
    { speaker: "田辺", text: "そんなもの、警察手帳を見せてやればいい", img: "doya.PNG" },
    { speaker: "榎田", text: "それは免罪符じゃないんですよ" },
    { speaker: "田辺", text: "結構便利だけどな", img: "tujou_ake.PNG" },
    { speaker: "田辺", text: "……日も暮れるのが早くなってきたな", img: "tujou_ake.PNG" },
    { speaker: "榎田", text: "そうですね" },
    { speaker: "田辺", text: "……", img: "tujou_toji.PNG" },
    { speaker: "榎田", text: "…………" },
    {
        id: "choice3",
        choices: [
            {
                text: "このまま黙る",
                next: [
                    { speaker: "榎田", text: "……………" },
                    { speaker: "田辺", text: "………………", img: "tujou_toji.PNG" },
                    { speaker: "榎田", text: "…………………" },
                    { speaker: "田辺", text: "……………………………", img: "tujou_toji.PNG" },
                    { speaker: "榎田", text: "（沈黙が不思議と気まずくないのは、大村くんだからでしょうか）", pts: 20 }
                ]
            },
            {
                text: "家にくるか聞く",
                next: [
                    { speaker: "榎田", text: "今日は家に来ますか？" },
                    { speaker: "田辺", text: "最初からそのつもりだが？", img: "tujou_ake.PNG" },
                    { speaker: "榎田", text: "今日は鍋にしようと思っています" },
                    { speaker: "田辺", text: "フン、不味くないか見物だな", img: "tujou_ake.PNG" },
                    { speaker: "榎田", text: "（…毎回そう言っておかわりしている気がする）", pts: 30 }
                ]
            },
            {
                text: "踊り出す",
                next: [
                    { speaker: "榎田", text: "踊ります" },
                    { speaker: "田辺", text: "は？", img: "o%3F.PNG" },
                    { speaker: "榎田", text: "ずんちゃずんちゃ……" },
                    { speaker: "榎田", text: "（……流石に教師として、そんなことはできない）" },
                    { jumpTo: "choice3" }
                ]
            }
        ]
    },
    { speaker: null, text: "ぺしゃ" },
    { speaker: "榎田", text: "？" },
    { speaker: "榎田", text: "……なにか、踏んだ感触が" },
    { speaker: "榎田", text: "何か、靴の裏についていませんか。大村くん" },
    { speaker: "田辺", text: "……", img: "tujou_toji.PNG" },
    { speaker: "田辺", text: "フッ……", img: "doya.PNG" },
    { speaker: "田辺", text: "何もついてないぞ", img: "wara.PNG" },
    { speaker: "榎田", text: "そうならいいのですが……", pts: 100 },
    { speaker: "榎田", text: "？" },
    { speaker: "榎田", text: "（なぜか大村くんが笑っている）" },
    { speaker: "田辺", text: "早くお前の家に行くぞ", img: "tujou_ake.PNG" },
    { speaker: "榎田", text: "上がることは前提なんですね" },
    { action: "epilogue" }
];

const epilogueScript = [
    "その後楽しく鍋パーティーをした",
    "大村くんは何杯も食べていた",
    "親交が深まった気がする……",
    "しかしどうして親交が深まったのかはよくわからない",
    "……",
    "次の日、靴の裏にカラフルなガムがついているのを発見した。",
    "少し、落ち込んだ。"
];

let currentQueue = [...scenario];
let affinity = 0;
let isTyping = false;
let currentText = "";
let typeTimeout;

const titleScreen = document.getElementById("title-screen");
const gameScreen = document.getElementById("game-screen");
const tanabeImg = document.getElementById("tanabe-img");
const dialogueContainer = document.getElementById("dialogue-container");
const speakerName = document.getElementById("speaker-name");
const dialogueText = document.getElementById("dialogue-text");
const choiceContainer = document.getElementById("choice-container");
const missionOverlay = document.getElementById("mission-overlay");
const affinityBarFill = document.getElementById("affinity-bar-fill");
const epilogueScreen = document.getElementById("epilogue-screen");
const epilogueTextEl = document.getElementById("epilogue-text");

const bgm1 = document.getElementById("bgm1");
const bgm2 = document.getElementById("bgm2");
const seDialogue = document.getElementById("se-dialogue");
const seChoice = document.getElementById("se-choice");

titleScreen.addEventListener("click", () => {
    // Blur effect and fade out
    titleScreen.style.filter = "blur(10px)";
    titleScreen.style.opacity = "0";
    
    // Attempt audio play
    bgm1.volume = 0.5;
    bgm2.volume = 0.5;
    bgm1.play().catch(e => console.log("BGM1 Play failed", e));
    bgm2.play().catch(e => console.log("BGM2 Play failed", e));
    
    setTimeout(() => {
        titleScreen.classList.add("hidden");
        gameScreen.classList.remove("hidden");
        processNext();
    }, 1000);
});

function processNext() {
    if (isTyping) {
        // Skip typing to end immediately
        clearTimeout(typeTimeout);
        dialogueText.innerHTML = currentText;
        isTyping = false;
        return;
    }

    if (currentQueue.length === 0) return;

    let node = currentQueue.shift();

    if (node.mission) {
        missionOverlay.innerText = node.mission;
        missionOverlay.classList.remove("hidden");
        missionOverlay.classList.add("mission-anim");
        
        dialogueContainer.style.pointerEvents = "none";
        
        setTimeout(() => {
            missionOverlay.classList.remove("mission-anim");
            missionOverlay.classList.add("hidden");
            dialogueContainer.style.pointerEvents = "auto";
            processNext();
        }, 2500); // Wait for animation
        return;
    }

    if (node.choices) {
        showChoices(node.choices);
        return;
    }

    if (node.action === "epilogue") {
        startEpilogue();
        return;
    }

    if (node.jumpTo) {
        const targetNode = scenario.find(n => n.id === node.jumpTo);
        if (targetNode) {
            currentQueue.unshift(targetNode);
        }
        processNext();
        return;
    }

    // Process dialogue
    if (node.speaker === null) {
        speakerName.style.display = 'none';
    } else if (node.speaker) {
        speakerName.style.display = 'block';
        speakerName.innerText = node.speaker;
    }

    if (node.img) {
        tanabeImg.src = node.img;
    }

    if (node.pts !== undefined) {
        addAffinity(node.pts);
    }

    typeText(node.text);
}

function showChoices(choices) {
    choiceContainer.innerHTML = "";
    choiceContainer.classList.remove("hidden");
    
    // Disable background clicks to prevent skipping choices
    dialogueContainer.style.pointerEvents = "none";
    gameScreen.style.pointerEvents = "none";

    choices.forEach(c => {
        const btn = document.createElement("div");
        btn.className = "choice-btn";
        btn.innerText = c.text;
        btn.style.pointerEvents = "auto";
        
        btn.onclick = (e) => {
            seChoice.currentTime = 0;
            seChoice.play().catch(err => console.log("SE Play failed", err));
            e.stopPropagation();
            choiceContainer.classList.add("hidden");
            
            // Restore clickability
            dialogueContainer.style.pointerEvents = "auto";
            gameScreen.style.pointerEvents = "auto";
            
            if (c.next) {
                currentQueue = [...c.next, ...currentQueue];
            }
            processNext();
        };
        choiceContainer.appendChild(btn);
    });
}

function typeText(text) {
    isTyping = true;
    currentText = text;
    dialogueText.innerHTML = "";
    let i = 0;

    function type() {
        if (i < text.length) {
            dialogueText.innerHTML += text.charAt(i);
            i++;
            typeTimeout = setTimeout(type, 40); // 40ms per char
        } else {
            isTyping = false;
        }
    }
    type();
}

function addAffinity(pts) {
    if (pts === 0) return;
    affinity += pts;
    if (affinity > 100) affinity = 100;
    affinityBarFill.style.width = affinity + "%";
    
    // Flash effect on bar
    const bg = document.querySelector('.affinity-bar-bg');
    bg.style.borderColor = '#ffd700';
    setTimeout(() => {
        bg.style.borderColor = '#fff';
    }, 400);
}

// Click anywhere on game screen to proceed dialogue
gameScreen.addEventListener("click", (e) => {
    // Only process next if choices aren't showing
    if (choiceContainer.classList.contains("hidden")) {
        seDialogue.currentTime = 0;
        seDialogue.play().catch(err => console.log("SE Play failed", err));
        processNext();
    }
});


// EPILOGUE LOGIC
let epilogueQueue = [...epilogueScript];
let epilogueTyping = false;
let epilogueTimeout;
let currentEpilogueText = "";
let epilogueHistory = "";

function startEpilogue() {
    epilogueScreen.classList.remove("hidden");
    // force reflow
    void epilogueScreen.offsetWidth;
    epilogueScreen.classList.add("visible");
    
    setTimeout(() => {
        gameScreen.classList.add("hidden"); 
        processEpilogueNext();
    }, 2000); // Give time for fade in
}

function processEpilogueNext() {
    if (epilogueTyping) {
        clearTimeout(epilogueTimeout);
        epilogueHistory += currentEpilogueText + "<br>";
        epilogueTextEl.innerHTML = epilogueHistory;
        epilogueTyping = false;
        return;
    }
    
    if (epilogueQueue.length === 0) {
        epilogueScreen.classList.remove("visible");
        setTimeout(() => {
            location.reload();
        }, 2000);
        return;
    }

    const text = epilogueQueue.shift();
    typeEpilogueText(text);
}

function typeEpilogueText(text) {
    epilogueTyping = true;
    currentEpilogueText = text;
    let i = 0;
    
    function type() {
        if (i < text.length) {
            epilogueTextEl.innerHTML = epilogueHistory + text.substring(0, i+1);
            i++;
            epilogueTimeout = setTimeout(type, 60);
        } else {
            epilogueTyping = false;
            epilogueHistory += text + "<br>";
        }
    }
    type();
}

epilogueScreen.addEventListener("click", () => {
    seDialogue.currentTime = 0;
    seDialogue.play().catch(err => console.log("SE Play failed", err));
    processEpilogueNext();
});
