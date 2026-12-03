const startButton = document.querySelector("#startButton");
const missionBox = document.querySelector("#missionBox");
const acceptMission = document.querySelector("#acceptMission");

const achievement = document.querySelector("#achievement");

const completeBox = document.querySelector("#completeBox");
const continueButton = document.querySelector("#continueButton");

const xpDisplay = document.querySelector("#xp");
const levelDisplay = document.querySelector("#level");

let xp = 0;
let level = 1;


// ===== OPENING STORY =====

const storyBox = document.getElementById("storyBox");
const characterName = document.getElementById("characterName");
const dialogueText = document.getElementById("dialogueText");
const nextDialogueButton = document.getElementById("nextDialogueButton");
const startMissionButton = document.getElementById("startMissionButton");

const dialogues = [
    {
        name: "همام الصباحي 😎",
        text: "يا شباب... عندي خبر خطير!"
    },
    {
        name: "صالح العولقي 🧠",
        text: "إذا الخبر عن العشاء، أنا مجهز خطة عبقرية!"
    },
    {
        name: "حسين المظّفري 🤨",
        text: "لحظة... قبل الخطة، مين دفع الحساب أمس؟"
    },
    {
        name: "همام الصباحي 😱",
        text: "العشاء اختفى! وهذا الجهاز الغريب يقول إنه يعرف مكانه!"
    },
    {
        name: "الجهاز الغامض 🤖",
        text: "تم تفعيل مهمة البحث عن العشاء. أمامكم 3 دقائق... بالتوفيق!"
    }
];

let dialogueIndex = 0;

startButton.addEventListener("click", function () {
    storyBox.style.display = "block";
    missionBox.style.display = "none";
    completeBox.style.display = "none";

    dialogueIndex = 0;

    characterName.textContent = dialogues[0].name;
    dialogueText.textContent = dialogues[0].text;

    nextDialogueButton.style.display = "inline-block";
    startMissionButton.style.display = "none";

    storyBox.scrollIntoView({ behavior: "smooth", block: "center" });
});

nextDialogueButton.addEventListener("click", function () {
    dialogueIndex++;

    if (dialogueIndex < dialogues.length) {
        characterName.textContent = dialogues[dialogueIndex].name;
        dialogueText.textContent = dialogues[dialogueIndex].text;
    }

    if (dialogueIndex === dialogues.length - 1) {
        nextDialogueButton.style.display = "none";
        startMissionButton.style.display = "inline-block";
    }
});

startMissionButton.addEventListener("click", function () {
    storyBox.style.display = "none";
    missionBox.style.display = "block";

    missionBox.scrollIntoView({ behavior: "smooth", block: "center" });
});


acceptMission.addEventListener("click", function () {

    xp += 50;

    xpDisplay.textContent = xp + " / 100";

    missionBox.style.display = "none";
    completeBox.style.display = "block";
    achievement.style.display = "flex";

});


continueButton.addEventListener("click", function () {

    completeBox.style.display = "none";

    if (xp >= 100) {

        level++;
        xp = 0;

        levelDisplay.textContent =
            String(level).padStart(2, "0");

        xpDisplay.textContent = xp + " / 100";

        alert("LEVEL UP!\n\nYou reached Level " + level);

    }

});

// ===== WORLD MAP =====

const locations = document.querySelectorAll(".location");

const locationDetails = document.querySelector("#locationDetails");
const locationTitle = document.querySelector("#locationTitle");
const locationDescription = document.querySelector("#locationDescription");

const locationData = {
    city: {
        title: "🌆 Neon City",
        description: "Investigate the city and find the missing data chip.",
        mission: "Find the missing data chip",
        xp: 50
    },

    factory: {
        title: "🏭 Abandoned Factory",
        description: "Investigate the abandoned factory and locate the mysterious signal.",
        mission: "Locate the mysterious signal",
        xp: 100
    },

    lab: {
        title: "🧪 Secret Laboratory",
        description: "Explore the secret laboratory and uncover the classified research.",
        mission: "Discover the secret research",
        xp: 150
    }
};

const missionXP = document.querySelector("#missionXP");
const missionMessage = document.querySelector("#missionMessage");
const completeMissionButton = document.querySelector("#completeMissionButton");

let selectedMission = null;
const completedMissions = new Set();

locations.forEach(function (location) {

    const button = location.querySelector(".explore-button");

    button.addEventListener("click", function () {

        const selectedLocation = location.dataset.location;
        const data = locationData[selectedLocation];

        selectedMission = selectedLocation;

        locationTitle.textContent = data.title;
        locationDescription.textContent =
            data.description + " Mission: " + data.mission + ".";

        missionXP.textContent = data.xp + " XP";

        missionMessage.textContent = completedMissions.has(selectedMission)
            ? "MISSION ALREADY COMPLETED!"
            : "";

        completeMissionButton.disabled =
            completedMissions.has(selectedMission);

        completeMissionButton.textContent =
            completedMissions.has(selectedMission)
                ? "MISSION COMPLETED"
                : "COMPLETE MISSION";

        locationDetails.style.display = "block";

        locationDetails.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});

completeMissionButton.addEventListener("click", function () {

    if (!selectedMission || completedMissions.has(selectedMission)) {
        return;
    }

    const mission = locationData[selectedMission];

    completedMissions.add(selectedMission);

    // Add XP
    xp += mission.xp;

    // Calculate level
    while (xp >= 100) {
        xp -= 100;
        level++;
    }

    // Update player stats
    levelDisplay.textContent = String(level).padStart(2, "0");
    xpDisplay.textContent = xp + " / 100";

    // Update mission interface
    missionMessage.textContent =
        "MISSION COMPLETE! +" + mission.xp + " XP";

    completeMissionButton.textContent = "MISSION COMPLETED";
    completeMissionButton.disabled = true;

});

// ===== BATTLE SYSTEM =====

const playerHPDisplay = document.querySelector("#playerHP");
const enemyHPDisplay = document.querySelector("#enemyHP");

const playerHealth = document.querySelector("#playerHealth");
const enemyHealth = document.querySelector("#enemyHealth");

const attackButton = document.querySelector("#attackButton");
const restartBattle = document.querySelector("#restartBattle");
const battleMessage = document.querySelector("#battleMessage");

let playerHP = 100;
let enemyHP = 100;
let battleOver = false;

function updateHealth() {

    playerHPDisplay.textContent = playerHP;
    enemyHPDisplay.textContent = enemyHP;

    playerHealth.style.width = playerHP + "%";
    enemyHealth.style.width = enemyHP + "%";

}

attackButton.addEventListener("click", function () {

    if (battleOver) return;

    // Player attacks the enemy
    const playerDamage = Math.floor(Math.random() * 16) + 15;

    enemyHP = Math.max(0, enemyHP - playerDamage);

    if (enemyHP === 0) {

        battleOver = true;

        updateHealth();

        battleMessage.textContent =
            "🏆 VICTORY! You defeated the Cyber Beast!";

        attackButton.disabled = true;

        return;
    }

    // Enemy counterattacks
    const enemyDamage = Math.floor(Math.random() * 11) + 5;

    playerHP = Math.max(0, playerHP - enemyDamage);

    updateHealth();

    if (playerHP === 0) {

        battleOver = true;

        battleMessage.textContent =
            "💥 DEFEAT! Your character has run out of HP.";

        attackButton.disabled = true;

        return;
    }

    battleMessage.textContent =
        "⚔️ You dealt " + playerDamage +
        " damage! The enemy dealt " + enemyDamage +
        " damage to you.";

});

restartBattle.addEventListener("click", function () {

    playerHP = 100;
    enemyHP = 100;
    battleOver = false;

    updateHealth();

    attackButton.disabled = false;

    battleMessage.textContent =
        "A new battle has begun! Good luck, Explorer.";

});

// ===== STORY CHOICES =====

const storyChoices = document.getElementById("storyChoices");
const choiceResult = document.getElementById("choiceResult");
const continueAfterChoice = document.getElementById("continueAfterChoice");
const choiceButtons = document.querySelectorAll(".choice-button");

let playerChoice = "";

nextDialogueButton.addEventListener("click", function () {
    if (dialogueIndex === dialogues.length - 1) {
        nextDialogueButton.style.display = "none";
        startMissionButton.style.display = "none";
        storyChoices.style.display = "block";
    }
});

choiceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        playerChoice = button.dataset.choice;

        const results = {
    device: {
        message: "💥 همام ضغط الزر... وفجأة بدأ الجهاز يغني! صالح: قلت لكم نحتاج خطة!",
        xp: 30
    },
    food: {
        message: "🍕 وجد همام علبة فارغة ورسالة: العشاء في المختبر السري! حسين: حتى العشاء صار عنده مختبر؟",
        xp: 20
    },
    salih: {
        message: "🧠 صالح رسم خطة من 27 خطوة... لكن نسي أن يكتب الخطوة الأولى!",
        xp: 40
    }
};

        choiceResult.textContent =
    results[playerChoice].message +
    " ⭐ حصلت على " + results[playerChoice].xp + " XP!";

xp += results[playerChoice].xp;

xpDisplay.textContent = xp;
choiceResult.textContent +=
    " مجموع نقاطك الآن: " + xp + " XP.";

        choiceButtons.forEach(function (choice) {
            choice.style.display = "none";
        });

        continueAfterChoice.style.display = "inline-block";
    });
});

continueAfterChoice.addEventListener("click", function () {
    storyChoices.style.display = "none";
    startMissionButton.style.display = "inline-block";
});