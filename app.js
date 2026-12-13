const boxes=[...document.querySelectorAll('.check input')];
const count=document.getElementById('count');
const progress=document.getElementById('progress');
const progressTrack=document.querySelector('.progress-track');
const scoreNumber=document.getElementById('scoreNumber');
const scoreText=document.getElementById('scoreText');
function update(){
  const n=boxes.filter(x=>x.checked).length;
  count.textContent=n;
  progress.style.width=(n/15*100)+'%';
  progressTrack.setAttribute('aria-valuenow',String(n));
  scoreNumber.textContent=n;
  if(n===0) scoreText.textContent='Complete the checklist to see your self-assessment result.';
  else if(n>=13) scoreText.textContent='Good operational coverage. Keep reviewing these controls and verify they are followed consistently.';
  else if(n>=8) scoreText.textContent='Improvement opportunities identified. Prioritise the unchecked items with the greatest operational impact.';
  else scoreText.textContent='High improvement priority. Start by identifying the causes behind the unchecked controls.';
}
boxes.forEach(x=>x.addEventListener('change',update));
document.getElementById('reset').addEventListener('click',()=>{
  boxes.forEach(x=>x.checked=false);
  update();
});
update();
