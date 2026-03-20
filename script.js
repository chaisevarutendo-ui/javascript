// ============================================
// SIMPLE JAVASCRIPT FOR ALL PAGES
// Works on biomedical.html, careers.html, and faculty.html
// ============================================

// ========== BIOMEDICAL FACTS DATABASE ==========
const biomedicalFacts = [
    "The first artificial heart was implanted in 1982 and worked for 112 days!",
    "Modern prosthetics can be controlled by brain signals!",
    "3D printing creates custom implants and even living tissue!",
    "MRI and CT scans use engineering to see inside the human body!",
    "Biomedical engineers helped create COVID-19 vaccines quickly!",
    "Nanobots are being developed to deliver medicine to cancer cells!",
    "Bionic eyes help blind people see again!",
    "The global biomedical market will reach $600 billion by 2030!"
];

// ========== FUNCTION TO SHOW RANDOM FACTS ==========
function showRandomFact() {
    const randomIndex = Math.floor(Math.random() * biomedicalFacts.length);
    const randomFact = biomedicalFacts[randomIndex];
    const factParagraph = document.getElementById('randomFact');
    
    if (factParagraph) {
        factParagraph.innerHTML = randomFact;
        factParagraph.style.backgroundColor = '#ffffcc';
        factParagraph.style.transition = 'all 0.5s';
        
        setTimeout(function() {
            factParagraph.style.backgroundColor = '';
        }, 2000);
    }
}

// ========== ADD FACT BOX TO ANY PAGE ==========
function addFactBox() {
    const factBox = document.createElement('div');
    
    factBox.style.backgroundColor = '#f0f0f0';
    factBox.style.padding = '15px';
    factBox.style.margin = '20px 0';
    factBox.style.borderRadius = '10px';
    factBox.style.cursor = 'pointer';
    factBox.style.textAlign = 'center';
    factBox.style.border = '2px solid #764ba2';
    factBox.style.fontWeight = 'bold';
    
    factBox.innerHTML = '💡 CLICK HERE FOR A BIOMEDICAL FACT! 💡';
    
    const factDisplay = document.createElement('p');
    factDisplay.id = 'randomFact';
    factDisplay.style.marginTop = '10px';
    factDisplay.style.padding = '10px';
    factDisplay.style.backgroundColor = '#e8f4f8';
    factDisplay.style.borderRadius = '5px';
    factDisplay.style.display = 'none';
    
    factBox.onclick = function() {
        showRandomFact();
        factDisplay.style.display = 'block';
    };
    
    factBox.appendChild(factDisplay);
    
    const firstHeading = document.querySelector('h1');
    if (firstHeading) {
        firstHeading.insertAdjacentElement('afterend', factBox);
    }
}

// ========== SIMPLE QUIZ ==========
function startQuiz() {
    const answer1 = prompt('🎯 BIOMEDICAL QUIZ! 🎯\n\nWhat does biomedical engineering combine?\n1. Engineering + Medicine + Biology\n2. Art + Music + Dance\n3. History + Geography\n\nType 1, 2, or 3:');
    
    if (answer1 === '1') {
        alert('✅ CORRECT! 🎉\n\nBiomedical engineering combines engineering, medicine, and biology!');
        
        const answer2 = prompt('Great! Second question:\n\nWhat do biomedical engineers create?\n1. Video games\n2. Medical devices like prosthetics\n3. Cars\n\nType 1, 2, or 3:');
        
        if (answer2 === '2') {
            alert('✅ PERFECT! 🌟\n\nYou really know biomedical engineering!');
        } else {
            alert('📚 Good try!\n\nBiomedical engineers create medical devices like prosthetics and imaging machines!');
        }
    } else {
        alert('📚 Keep learning!\n\nBiomedical engineering combines engineering, medicine, and biology! 💪');
    }
}

// ========== ADD QUIZ BUTTON ==========
function addQuizButton() {
    const quizButton = document.createElement('button');
    quizButton.innerHTML = '🎯 TAKE THE QUIZ! 🎯';
    quizButton.style.backgroundColor = '#764ba2';
    quizButton.style.color = 'white';
    quizButton.style.border = 'none';
    quizButton.style.padding = '12px 24px';
    quizButton.style.borderRadius = '25px';
    quizButton.style.fontSize = '16px';
    quizButton.style.cursor = 'pointer';
    quizButton.style.margin = '20px auto';
    quizButton.style.display = 'block';
    quizButton.style.fontWeight = 'bold';
    
    quizButton.onclick = startQuiz;
    
    const factBox = document.querySelector('div[style*="cursor: pointer"]');
    if (factBox) {
        factBox.insertAdjacentElement('afterend', quizButton);
    }
}

// ========== VISITOR COUNTER ==========
function updateVisitorCount() {
    let count = localStorage.getItem('pageVisitCount');
    if (count === null) {
        count = 0;
    }
    count = Number(count) + 1;
    localStorage.setItem('pageVisitCount', count);
    
    let counterElement = document.getElementById('visitorCounter');
    if (!counterElement) {
        counterElement = document.createElement('div');
        counterElement.id = 'visitorCounter';
        counterElement.style.backgroundColor = '#333';
        counterElement.style.color = 'white';
        counterElement.style.padding = '8px';
        counterElement.style.textAlign = 'center';
        counterElement.style.position = 'fixed';
        counterElement.style.bottom = '10px';
        counterElement.style.right = '10px';
        counterElement.style.borderRadius = '8px';
        counterElement.style.fontSize = '12px';
        counterElement.style.fontWeight = 'bold';
        counterElement.style.zIndex = '999';
        document.body.appendChild(counterElement);
    }
    counterElement.innerHTML = '👥 Visits: ' + count;
}

// ========== LINK HOVER EFFECTS ==========
function addLinkEffects() {
    const allLinks = document.querySelectorAll('a');
    for (let i = 0; i < allLinks.length; i++) {
        const link = allLinks[i];
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.display = 'inline-block';
            this.style.transition = 'transform 0.3s';
        });
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
}

// ========== RUN EVERYTHING ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ JavaScript is running on this page!');
    addFactBox();
    addQuizButton();
    addLinkEffects();
    updateVisitorCount();
});