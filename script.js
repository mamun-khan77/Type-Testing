const textToType = [
`The art of learning is a journey full of discovery and challenges. Every day presents new opportunities to acquire knowledge, develop skills, and improve oneself. Reading books, exploring new ideas, and asking questions are essential practices that sharpen the mind. Even small habits, like setting goals, reviewing progress, and reflecting on experiences, contribute to personal growth. Collaboration with peers and sharing knowledge strengthens understanding and inspires creativity. Mistakes are not failures, but rather stepping stones that guide improvement. Patience, persistence, and consistency are crucial for success, and embracing change allows one to adapt to evolving circumstances. Life is a combination of experiences, lessons, and relationships, and those who actively engage in learning tend to thrive. The process of learning itself brings fulfillment, builds confidence, and opens doors to endless possibilities, making the journey as valuable as the destination itself.`,

`Time management is an essential skill for achieving balance and productivity in life. Organizing tasks, prioritizing responsibilities, and setting realistic goals allow individuals to accomplish more within limited hours. Planning daily routines, using calendars, and breaking down complex projects into manageable steps make work more efficient. Avoiding distractions, maintaining focus, and reviewing progress regularly help sustain momentum and prevent burnout. Incorporating breaks and leisure activities ensures mental clarity and sustained motivation. Reflection and adjustment of strategies enhance effectiveness and enable better handling of unexpected challenges. Consistent application of these principles fosters discipline, reduces stress, and improves overall performance. Ultimately, mastering time management empowers individuals to pursue personal and professional goals confidently while maintaining a healthy, organized lifestyle.`,

`Technology advances at an unprecedented pace, reshaping the way we live, work, and communicate. Staying informed about innovations, exploring new tools, and adapting to changes are vital for personal and professional growth. Learning programming, understanding digital systems, and developing problem-solving skills provide opportunities to participate in technological progress. Collaboration, critical thinking, and experimentation allow individuals to innovate and create solutions that impact communities. Embracing technology responsibly ensures efficiency, security, and positive influence on society. Moreover, integrating creativity and analytical reasoning fosters innovation and opens doors to new opportunities. Those who remain curious, flexible, and proactive are better positioned to navigate the evolving digital landscape, turning challenges into advantages and contributing meaningfully to technological development and progress.`,

`Creativity is a powerful force that drives innovation, expression, and problem-solving. Exploring ideas freely, experimenting with different approaches, and combining knowledge from various fields encourages originality. Practicing creativity regularly strengthens critical thinking and adaptability, which are essential skills in every profession. Observation, reflection, and curiosity are foundational elements for generating novel concepts and solutions. Collaboration and sharing ideas with others broaden perspectives and inspire improvement. Creative individuals often find unconventional solutions to complex problems and identify opportunities overlooked by others. Embracing mistakes and learning from failures nurtures growth and resilience. Ultimately, creativity enhances personal development, enriches experiences, and contributes to progress in art, science, technology, and everyday life, making it a vital quality to cultivate intentionally and consistently.`,

`Effective communication is key to building relationships, achieving goals, and resolving conflicts. Listening attentively, expressing thoughts clearly, and adapting messages to the audience enhances understanding. Nonverbal cues, such as body language and tone, convey meaning beyond words and influence interactions. Feedback and active engagement foster mutual respect and collaboration, whether in professional or personal contexts. Practicing empathy, patience, and clarity strengthens connections and minimizes misunderstandings. Communication is not just about speaking, but also about understanding others’ perspectives and responding thoughtfully. Mastering these skills contributes to leadership, teamwork, and personal development. By honing communication abilities, individuals can express ideas persuasively, negotiate effectively, and build networks that support growth, innovation, and shared success.`,

`Physical and mental well-being are intertwined aspects of a balanced life. Regular exercise, proper nutrition, and adequate rest maintain physical health, while mindfulness, reflection, and relaxation nurture mental clarity. Establishing routines, setting goals, and tracking progress contribute to consistency and motivation. Engaging in hobbies, social connections, and creative activities promotes happiness and reduces stress. Overcoming challenges, cultivating resilience, and maintaining positive habits enhance self-confidence and performance. Awareness of personal limits and the ability to seek support when needed are essential for long-term health. Holistic approaches that address both mind and body foster energy, focus, and overall quality of life. Committing to well-being is a continuous process that supports personal growth, productivity, and fulfillment.`,

`Leadership requires vision, responsibility, and the ability to inspire others. Effective leaders communicate clearly, make informed decisions, and foster collaboration within teams. They set goals, monitor progress, and provide guidance while encouraging independence and accountability. Adaptability, empathy, and problem-solving skills help navigate complex situations and maintain team cohesion. Recognizing achievements, addressing challenges constructively, and promoting continuous improvement strengthen trust and motivation. Leadership is not solely about authority, but about facilitating growth, cultivating talent, and creating an environment where individuals thrive. By modeling integrity, resilience, and creativity, leaders influence positive change, drive innovation, and ensure sustainable success for organizations and communities alike.`,

`Learning languages opens doors to cultures, ideas, and connections across the world. Developing vocabulary, grammar, and pronunciation skills requires practice, immersion, and engagement with native speakers or authentic materials. Reading, writing, listening, and speaking complement each other to strengthen proficiency and confidence. Understanding idioms, expressions, and cultural context deepens comprehension and communication. Consistent practice, patience, and curiosity are essential for mastery. Learning languages enhances cognitive abilities, improves memory, and fosters empathy by exposing learners to diverse perspectives. Being multilingual increases personal and professional opportunities, encourages adaptability, and enriches social experiences, ultimately contributing to lifelong learning and cross-cultural understanding.`,

`Problem-solving is a critical skill applicable in every aspect of life. Approaching challenges systematically, analyzing information, and considering alternatives lead to effective solutions. Creativity and logical reasoning complement analytical thinking by enabling novel approaches. Collaboration and seeking feedback improve outcomes and foster learning. Mistakes should be viewed as opportunities to refine strategies and build resilience. Developing problem-solving skills requires persistence, reflection, and continuous practice. Applying these skills thoughtfully empowers individuals to overcome obstacles, make informed decisions, and achieve personal and professional objectives efficiently. Mastery of problem-solving not only enhances performance but also builds confidence and adaptability in dynamic environments.`,

`Time spent reading, reflecting, and writing cultivates intellectual growth and personal development. Exposure to diverse ideas, narratives, and perspectives enriches understanding and inspires creativity. Journaling, note-taking, and summarizing information reinforce learning and memory retention. Discussions with peers, mentors, or communities encourage critical thinking, active listening, and articulate expression. Reading challenging materials expands vocabulary, comprehension, and analytical skills. Consistent engagement with texts and ideas fosters curiosity, discipline, and lifelong learning habits. Through the synthesis of knowledge, reflection, and practical application, individuals can develop deeper insights, solve problems effectively, and make meaningful contributions to society while enhancing personal growth and fulfillment.`
];


let timer = 60;
let interval;
let mistakes = 0;
let started = false;

const textElement = document.getElementById("text-to-type");
const inputText = document.getElementById("input-text");
const startBtn = document.getElementById("start-btn");
const timerElement = document.getElementById("timer");
const wpmElement = document.getElementById("wpm");
const mistakesElement = document.getElementById("mistakes");

// Start Test
startBtn.addEventListener("click", () => {
    resetTest();
    textElement.textContent = textToType[Math.floor(Math.random() * textToType.length)];
    inputText.disabled = false;
    inputText.focus();
    started = true;
    interval = setInterval(updateTimer, 1000);
});

// Update Timer
function updateTimer() {
    if (timer > 0) {
        timer--;
        timerElement.textContent = timer;
        calculateWPM();
    } else {
        endTest();
    }
}

// Input Event for real-time mistakes highlight
inputText.addEventListener("input", () => {
    if (!started) return;

    const typed = inputText.value;
    const original = textElement.textContent;

    mistakes = 0;

    // Highlight correct/wrong letters
    let coloredText = "";
    for (let i = 0; i < original.length; i++) {
        if (typed[i] == null) {
            coloredText += original[i];
        } else if (typed[i] === original[i]) {
            coloredText += `<span class="correct">${original[i]}</span>`;
        } else {
            coloredText += `<span class="wrong">${original[i]}</span>`;
            mistakes++;
        }
    }

    textElement.innerHTML = coloredText;
    mistakesElement.textContent = mistakes;
    calculateWPM();
});

// Calculate WPM
function calculateWPM() {
    const wordsTyped = inputText.value.trim().split(/\s+/).length;
    const timeSpent = 60 - timer;
    const wpm = timeSpent > 0 ? Math.round((wordsTyped / timeSpent) * 60) : 0;
    wpmElement.textContent = wpm;
}

// Reset Test
function resetTest() {
    clearInterval(interval);
    timer = 60;
    mistakes = 0;
    timerElement.textContent = timer;
    mistakesElement.textContent = mistakes;
    wpmElement.textContent = 0;
    inputText.value = "";
    textElement.textContent = "";
}

// End Test and redirect to results
function endTest() {
    clearInterval(interval);
    inputText.disabled = true;
    started = false;

    localStorage.setItem("wpm", wpmElement.textContent);
    localStorage.setItem("mistakes", mistakesElement.textContent);
    localStorage.setItem("typedText", inputText.value);

    window.location.href = "results.html";
}
