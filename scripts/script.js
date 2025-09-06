// get all levels

const allLesson = () => {
    const url = 'https://openapi.programming-hero.com/api/levels/all';
    fetch(url)
    .then((res)=> res.json())
    .then((json) => displayLesson(json.data))
}

const loadWords = (id) => {
    
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then((res)=> res.json())
    .then((json) => {
        const clickBtn = document.getElementById(`lesson-btn-${id}`) 
        removeActive();
        clickBtn.classList.add('active'); 
        // console.log(clickBtn);
        displayWords(json.data)
    })
}

const removeActive = () => {
    const lessonBtns = document.querySelectorAll('.lesson-btn');
    for(const btn of lessonBtns){
        btn.classList.remove('active')
    }
    // console.log(lessonBtns);
}

const displayLesson = (lessons) => {
    //get the container
    const lessonBtnContainer = document.getElementById('level-container')
    //get into every lessons
    for(const lesson of lessons){
        // console.log(lesson)
        // create element
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `
        <button class="lesson-btn btn btn-outline btn-primary" id="lesson-btn-${lesson.level_no}" onClick="loadWords(${lesson.level_no})">Lesson - ${lesson.level_no}</button>
        `
        // append
        lessonBtnContainer.appendChild(btnDiv);
    }

}


// {
//     "id": 109,
//     "level": 2,
//     "word": "Walk",
//     "meaning": "হাঁটা",
//     "pronunciation": "ওয়াক"
// }
const displayWords = (words) => {
    const wordContainer = document.getElementById('word-container')
    
    wordContainer.innerHTML = ''
    if(words.length < 1){
        const blank = document.createElement('div');
        blank.innerHTML = `
        <div class="primary-msg bg-gray-200 p-20 mt-5 text-center">
                    <p class="text-gray-500">কোন word পাওয়া যায়নি </p>
                    <h1 class="text-gray-700 text-3xl font-bold mt-3">অন্য Lesson Select করুন।</h1>
                </div>
        `
        
        wordContainer.appendChild(blank)
        return;
    }
    words.forEach((word) => {
        // console.log(word);
        const card = document.createElement('div');
        card.innerHTML = `
                <div class="bg-white p-3 rounded-lg">
                    <h2 class="text-2xl font-bold">${word.word}</h2>
                    <h4 class="my-3">Meaning / pronunciation</h4>
                    <h2 class="text-[18px] font-bold">${word.meaning} / ${word.pronunciation}</h2>
                    <div class="flex justify-between">
                        <button onclick="loadWordDetail(${word.id})"></i><i class="fa-solid fa-circle-info"></i></button>
                        <button><i class="fa-solid fa-volume-high"></i></i></button>
                    </div>
                </div>
        `
        wordContainer.appendChild(card)
    });

}

const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    const response = await fetch(url)
    const details = await response.json();
    displayWordDetails(details.data);
}

// {
//     "word": "Cautious",
//     "meaning": "সতর্ক",
//     "pronunciation": "কশাস",
//     "level": 2,
//     "sentence": "Be cautious while crossing the road.",
//     "points": 2,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "careful",
//         "alert",
//         "watchful"
//     ],
//     "id": 3
// }

const displayWordDetails = (word) => {
    console.log(word)
    const detailsBox = document.getElementById('details-container')
    detailsBox.innerHTML = `
                    <div>
                        <h2 class="text-2xl font-bold">${word.word}</h2>
                        <p>${word.meaning}</p>
                        <p>${word.pronunciation}</p>
                        <span>${word.synonyms[0]}</span>
                        <span>${word.synonyms[1]}</span>
                        <span>${word.synonyms[2]}</span>
                        
                    </div>
                    <div>
                        <h2 class="text-2xl">Synonyms</h2>
                        <div>${createElements(word.synonyms)}</div>
                    </div>
    `

    document.getElementById('word_modal').showModal();

}

//reusable func
const createElements = (arr) => {
    const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
    return htmlElements.join(" ");
}
allLesson()