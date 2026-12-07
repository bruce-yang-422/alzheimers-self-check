const assessment=document.querySelector('#assessment');
const results=document.querySelector('#results');
const form=document.querySelector('#check-form');
const steps=[...form.querySelectorAll('fieldset')];
let current=0;

const showStep=(index)=>{
  current=index;
  steps.forEach((step,i)=>step.hidden=i!==index);
  document.querySelector('[data-step-label]').textContent=`${index+1} / ${steps.length}`;
  document.querySelector('[data-progress]').style.width=`${((index+1)/steps.length)*100}%`;
  document.querySelector('[data-back]').disabled=index===0;
  document.querySelector('[data-next]').textContent=index===steps.length-1?'查看我的行動地圖':'下一步';
  assessment.scrollIntoView({behavior:'smooth',block:'start'});
};

document.querySelector('[data-start]').addEventListener('click',()=>{assessment.hidden=false;results.hidden=true;showStep(0)});
document.querySelector('[data-close]').addEventListener('click',()=>{assessment.hidden=true;document.querySelector('#top').scrollIntoView({behavior:'smooth'})});
document.querySelector('[data-back]').addEventListener('click',()=>showStep(Math.max(0,current-1)));
document.querySelector('[data-next]').addEventListener('click',()=>{
  const selected=steps[current].querySelector('input:checked');
  if(!selected){steps[current].querySelector('input').focus();return}
  if(current<steps.length-1){showStep(current+1)}else{renderResults()}
});

const advice={
  activity:['身體活動','把活動變成每週固定約會','從每天 10 分鐘快走或適合您的安全活動開始，逐步加入肌力與平衡訓練。'],
  vascular:['心血管健康','安排一次數值盤點','和醫療人員確認血壓、血糖、LDL 膽固醇與體重的個人目標，依醫囑治療。'],
  senses:['聽力與視力','別讓感官困擾拖延','安排聽力與視力檢查；合適的眼鏡、助聽器或治療能支持社交與安全。'],
  connection:['社交與學習','建立可持續的連結','選一項每週能做的互動：通話、共餐、社區活動或和朋友一起學新事物。'],
  mood:['情緒與睡眠','先照顧情緒與睡眠','持續低落、失去興趣或睡眠困擾都值得求助；它們可能影響注意力與記憶，且可以治療。'],
  habits:['菸酒與安全','為大腦減少額外負擔','尋求戒菸與減酒支持，騎乘時戴安全帽，並改善照明、地墊與浴室防滑。']
};

function renderResults(){
  const data=new FormData(form); const cards=[]; let priorities=0;
  Object.entries(advice).forEach(([key,[label,title,text]])=>{const score=Number(data.get(key));const level=score===2?'priority':score===1?'watch':'steady';if(score===2)priorities++;cards.push(`<article class="result-card ${level}"><small>${level==='priority'?'優先處理':level==='watch'?'值得留意':'持續保持'}・${label}</small><h3>${level==='steady'?'做得很好，繼續保持':title}</h3><p>${level==='steady'?'目前是您的保護力之一。保持規律，並在狀況改變時重新檢視。':text}</p></article>`)});
  document.querySelector('[data-result-cards]').innerHTML=cards.join('');
  const change=Number(data.get('change')); const mood=Number(data.get('mood')); const concern=data.get('path')==='concern';
  const summary=change>=3?'您回報了持續影響日常的變化。生活習慣仍值得照顧，但現在最重要的是安排專業評估。':priorities?`您有 ${priorities} 個面向適合優先行動。一次選一件最容易開始的事，比追求完美更重要。`:'多數面向目前都有不錯的保護基礎；請持續保持，並定期檢視健康與生活變化。';
  document.querySelector('[data-result-summary]').textContent=summary;
  const urgent=change>=3||concern;
  document.querySelector('[data-care-callout]').innerHTML=urgent?'<h3>建議安排專業評估</h3><p>請邀請熟悉近況的家人陪同，記錄變化從何時開始、如何影響日常，諮詢家庭醫學科、神經內科、精神科或失智共同照護中心。即使簡短自評未發現異常，也不能排除健康問題。</p>':mood>=2?'<h3>情緒也值得被照顧</h3><p>情緒低落與睡眠困擾可能影響記憶與專注，也可能和認知問題同時存在。請優先和醫療或心理專業人員談談，不必獨自承受。</p>':'<h3>這是一份健康行動參考</h3><p>本結果不代表罹病機率，也不能確診或排除疾病。若日後出現持續的記憶、判斷或日常功能變化，請由熟悉近況的家人陪同尋求專業評估。</p>';
  assessment.hidden=true;results.hidden=false;results.scrollIntoView({behavior:'smooth',block:'start'});
}

document.querySelector('[data-restart]').addEventListener('click',()=>{form.reset();results.hidden=true;assessment.hidden=false;showStep(0)});
document.querySelector('[data-lang-toggle]').addEventListener('click',()=>alert('English full version is being prepared. The assessment currently uses Traditional Chinese to keep health guidance clear and precise.'));
