// get all levels

const allLesson = () => {
    const url = 'https://openapi.programming-hero.com/api/levels/all';
    fetch(url)
    .then((res)=> res.json())
    .then((json) => displayLesson(json.data))
}

const loadWords = (id) => {
    console.log(id);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then((res)=> res.json())
    .then((json) => displayWords(json.data))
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
        <button class="btn btn-outline btn-primary" onClick="loadWords(${lesson.level_no})">Lesson - ${lesson.level_no}</button>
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
    words.forEach((word) => {
        console.log(word);
        const card = document.createElement('div');
        card.innerHTML = `
                <div class="bg-white p-3 rounded-lg">
                    <h2 class="text-2xl font-bold">${word.word}</h2>
                    <h4 class="my-3">Meaning /Pronounciation</h4>
                    <h2 class="text-2xl font-bold">${word.meaning}</h2>
                </div>
        `
        wordContainer.appendChild(card)
    });

}


allLesson()