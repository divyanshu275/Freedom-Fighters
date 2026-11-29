document.addEventListener("DOMContentLoaded",()=>{
 const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
 if(menu&&nav)menu.addEventListener("click",()=>nav.classList.toggle("open"));
 const theme=document.getElementById("theme-toggle");
 if(theme){theme.addEventListener("click",()=>{document.body.classList.toggle("dark");theme.textContent=document.body.classList.contains("dark")?"☀":"☾";});}
 const search=document.getElementById("fighter-search"),cards=[...document.querySelectorAll(".fighter-card")],empty=document.getElementById("search-empty");
 if(search){search.addEventListener("input",()=>{const term=search.value.toLowerCase().trim();let shown=0;cards.forEach(c=>{const match=(c.dataset.search+" "+c.textContent).toLowerCase().includes(term);c.classList.toggle("hidden",!match);if(match)shown++;});if(empty)empty.classList.toggle("hidden",shown>0);});}
 const filter=document.getElementById("timeline-filter"),events=[...document.querySelectorAll(".timeline-item")],tEmpty=document.getElementById("timeline-empty");
 if(filter){filter.addEventListener("change",()=>{let shown=0;events.forEach(e=>{const era=e.dataset.era;let match=filter.value==="all"||(filter.value==="1800"&&era==="1800")||(filter.value==="1900"&&era==="1900")||(filter.value==="1931"&&era==="1931");e.classList.toggle("hidden",!match);if(match)shown++;});if(tEmpty)tEmpty.classList.toggle("hidden",shown>0);});}
 const quiz=document.getElementById("quiz-form"),result=document.getElementById("quiz-result");
 if(quiz)quiz.addEventListener("submit",e=>{e.preventDefault();const answers={q1:"b",q2:"a",q3:"c",q4:"a",q5:"b"};let score=0;Object.keys(answers).forEach(k=>{const selected=quiz.querySelector(`input[name="${k}"]:checked`);if(selected&&selected.value===answers[k])score++;});result.textContent=`You scored ${score} out of 5. ${score===5?"Excellent!":score>=3?"Good work—keep learning!":"Keep exploring the website and try again!"}`;});
 const feedback=document.getElementById("feedback-form"),fResult=document.getElementById("feedback-result");
 if(feedback)feedback.addEventListener("submit",e=>{e.preventDefault();if(!feedback.checkValidity()){feedback.reportValidity();return;}const name=document.getElementById("visitor-name").value.trim();fResult.textContent=`Thank you, ${name}! Your feedback has been recorded in this demo.`;feedback.reset();});
});