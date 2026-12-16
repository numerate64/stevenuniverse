const questions = [
  { text: "A friend is quiet after a tough day. What feels most natural?", answers: [["Ask if they want company, then listen.", { Steven: 2, Connie: 1 }], ["Give them space and check back later.", { Lapis: 2, Garnet: 1 }], ["Make them laugh, if they’re up for it.", { Amethyst: 2, Steven: 1 }], ["Help untangle what happened, one piece at a time.", { Pearl: 2, Peridot: 1 }]] },
  { text: "When plans suddenly change, you tend to…", answers: [["Find a way to make everyone feel okay.", { Steven: 2, Garnet: 1 }], ["Pause, then make a clear new plan.", { Garnet: 2, Pearl: 1 }], ["Try something unexpected. Why not?", { Amethyst: 2, Peridot: 1 }], ["Take a moment alone to regroup.", { Lapis: 2, Pearl: 1 }]] },
  { text: "A group project needs your kind of help. You…", answers: [["Notice who hasn’t had a chance to speak.", { Steven: 2, Connie: 1 }], ["Organize the steps and keep things moving.", { Pearl: 2, Garnet: 1 }], ["Bring a fresh idea nobody expected.", { Peridot: 2, Amethyst: 1 }], ["Keep the group calm when the pressure rises.", { Garnet: 2, Steven: 1 }]] },
  { text: "What would you most like to get better at?", answers: [["Trusting that I don’t have to solve everything.", { Steven: 2, Pearl: 1 }], ["Letting other people see the real me.", { Amethyst: 2, Lapis: 1 }], ["Taking a brave first step even when I’m nervous.", { Connie: 2, Steven: 1 }], ["Changing my mind when I learn something new.", { Peridot: 2, Garnet: 1 }]] },
  { text: "Choose a perfect afternoon in Beach City.", answers: [["A picnic with friends and no schedule.", { Steven: 2, Garnet: 1 }], ["Fixing or making something with my hands.", { Peridot: 2, Pearl: 1 }], ["Music, jokes, and a little friendly chaos.", { Amethyst: 2, Steven: 1 }], ["A peaceful spot where I can just be.", { Lapis: 2, Pearl: 1 }]] },
  { text: "Someone misunderstands you. What do you hope for?", answers: [["A chance to explain what I meant.", { Steven: 2, Connie: 1 }], ["Time to find the words without being rushed.", { Lapis: 2, Pearl: 1 }], ["A direct conversation where we both listen.", { Garnet: 2, Connie: 1 }], ["A little humor to take the sting out first.", { Amethyst: 2, Steven: 1 }]] },
  { text: "What kind of courage do you admire most?", answers: [["Standing up for someone who feels alone.", { Steven: 2, Connie: 1 }], ["Being honest about what you need.", { Lapis: 2, Amethyst: 1 }], ["Keeping a promise through a hard season.", { Garnet: 2, Pearl: 1 }], ["Admitting when you were wrong.", { Peridot: 2, Steven: 1 }]] },
  { text: "When you learn a new skill, you like to…", answers: [["Practice until it feels steady.", { Connie: 2, Pearl: 1 }], ["Experiment and see what happens.", { Peridot: 2, Amethyst: 1 }], ["Learn with someone I trust.", { Steven: 2, Garnet: 1 }], ["Go at my own pace, away from the crowd.", { Lapis: 2, Pearl: 1 }]] },
  { text: "What helps you feel like you belong?", answers: [["People who let me be a work in progress.", { Steven: 2, Amethyst: 1 }], ["Being appreciated for what I bring.", { Pearl: 2, Connie: 1 }], ["Knowing I can say no and still be cared for.", { Lapis: 2, Garnet: 1 }], ["Making something new with people I like.", { Peridot: 2, Amethyst: 1 }]] },
  { text: "Pick a little reminder to carry with you.", answers: [["There is always room to grow.", { Steven: 2, Peridot: 1 }], ["I can trust the people who show up.", { Garnet: 2, Connie: 1 }], ["I don’t have to be anyone but myself.", { Amethyst: 2, Lapis: 1 }], ["I can choose what comes next.", { Pearl: 2, Lapis: 1 }]] }
];
const data = GEM_DATA.characters;
const scores = Object.fromEntries(Object.keys(data).map(name => [name, 0]));
let index = 0;
const questionCard = document.querySelector("#question-card");
const resultCard = document.querySelector("#result-card");
const progress = document.querySelector("#quiz-progress-fill");
const track = document.querySelector(".progress-track");
const step = document.querySelector("#quiz-step");
const percent = document.querySelector("#quiz-percent");
function render() {
  const item = questions[index];
  const value = Math.round(index / questions.length * 100);
  step.textContent = `Question ${index + 1} of ${questions.length}`;
  percent.textContent = `${value}%`;
  progress.style.width = `${value}%`;
  track.setAttribute("aria-valuenow", value);
  document.querySelector("#question-text").textContent = item.text;
  const answers = document.querySelector("#answers");
  answers.replaceChildren();
  item.answers.forEach(([label, weights]) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => choose(weights));
    answers.append(button);
  });
}
function choose(weights) {
  Object.entries(weights).forEach(([name, points]) => scores[name] += points);
  index += 1;
  if (index < questions.length) return render();
  showResult();
}
function showResult() {
  const name = Object.entries(scores).sort((a,b) => b[1] - a[1])[0][0];
  const gem = data[name];
  questionCard.hidden = true;
  resultCard.hidden = false;
  document.querySelector("#result-gem").style.setProperty("--gem-color", gem.color);
  document.querySelector("#result-gem span").textContent = gem.mark;
  document.querySelector("#result-name").textContent = name;
  document.querySelector("#result-description").textContent = gem.description;
  document.querySelector("#result-traits").replaceChildren(...gem.traits.map(trait => { const tag=document.createElement("span"); tag.className="trait-chip"; tag.textContent=trait; return tag; }));
  document.querySelector("#quiz-status").textContent = "A little reflection, saved on this device only.";
  try { localStorage.setItem(GEM_DATA.storageKey, JSON.stringify({ lastResult: name })); } catch {}
  progress.style.width = "100%"; percent.textContent = "100%"; track.setAttribute("aria-valuenow", 100);
}
document.querySelector("#quiz-again").addEventListener("click", () => {
  index = 0; Object.keys(scores).forEach(name => scores[name] = 0);
  questionCard.hidden = false; resultCard.hidden = true; render();
  document.querySelector("#question-text").focus?.();
});
render();
