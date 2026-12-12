"use strict";
const COMMON=["password","123456","123456789","qwerty","abc123","password1","12345678","111111","123123","admin","letmein","welcome","monkey","dragon","football","iloveyou","sunshine","princess","toufiq","india","cricket","1234567890","qwerty123","1q2w3e","654321","superman","batman","login","passw0rd","starwars","freedom","whatever","trustno1","baseball","master","killer","hunter","charlie","jordan","michael","shadow","ashley","bailey","pepper","1234","12345","1234567","1234567891"];
const $=id=>document.getElementById(id);
function poolSize(pw){
  let pool=0;
  if(/[a-z]/.test(pw))pool+=26;
  if(/[A-Z]/.test(pw))pool+=26;
  if(/[0-9]/.test(pw))pool+=10;
  if(/[^a-zA-Z0-9\s]/.test(pw))pool+=33;
  if(/\s/.test(pw))pool+=1;
  return pool;
}
function penalties(pw){
  // Return {bits, warnings[]} — subtract entropy for predictable patterns.
  let bits=0;const warnings=[];
  const lower=pw.toLowerCase();
  if(COMMON.some(c=>lower===c||lower.startsWith(c))){
    bits+=40;warnings.push("This is (or starts with) a very common password — attackers try these first.");
  }
  if(/(.)\1{2,}/.test(pw)){bits+=8;warnings.push("Repeated characters (aaa, 111) add almost no strength.");}
  const seqs=["abcdefghijklmnopqrstuvwxyz","0123456789","qwertyuiop","asdfghjkl","zxcvbnm"];
  for(const s of seqs){
    for(let i=0;i+3<s.length;i++){
      const chunk=s.slice(i,i+4);
      if(lower.includes(chunk)||lower.includes([...chunk].reverse().join(""))){
        bits+=10;warnings.push("Keyboard/alphabet sequences (abcd, 1234, qwerty) are guessed early.");i=s.length;break;
      }
    }
    if(warnings.length&&bits>=10&&seqs.indexOf(s)>=0&&warnings.some(w=>w.includes("sequences")))break;
  }
  if(/^(19|20)\d\d$/.test(pw)||/(19|20)\d\d/.test(pw)&&pw.length<=10){
    bits+=6;warnings.push("Years/dates are easy to guess — avoid birth years.");
  }
  if(/^[A-Z][a-z]+\d{1,4}[!@#$]?$/.test(pw)){
    bits+=12;warnings.push("Capitalised-word + digits + symbol is the most common human pattern.");
  }
  return{bits,warnings};
}
function formatTime(seconds){
  if(!isFinite(seconds)||seconds>3.15e18)return "longer than the age of the universe";
  if(seconds<1)return "instantly";
  const units=[["second",1],["minute",60],["hour",3600],["day",86400],["year",31557600],
               ["thousand years",3.15576e10],["million years",3.15576e13],["billion years",3.15576e16]];
  let chosen=units[0];
  for(const u of units){if(seconds>=u[1])chosen=u;}
  const val=seconds/chosen[1];
  const shown=val>=100?Math.round(val).toLocaleString("en-IN"):val.toFixed(1);
  return "about "+shown+" "+chosen[0]+(val>=2&&!chosen[0].endsWith("s")?"s":"");
}
function analyse(){
  const pw=$("pw").value;
  const pool=poolSize(pw);
  let entropy=pw.length&&pool?pw.length*Math.log2(pool):0;
  const pen=penalties(pw);
  entropy=Math.max(0,entropy-pen.bits);
  const checks={
    len8:pw.length>=8,len12:pw.length>=12,
    lower:/[a-z]/.test(pw),upper:/[A-Z]/.test(pw),
    digit:/[0-9]/.test(pw),symbol:/[^a-zA-Z0-9\s]/.test(pw),
    nospace:pw.length>0&&pw===pw.trim(),
    notcommon:pw.length>0&&!COMMON.some(c=>pw.toLowerCase()===c||pw.toLowerCase().startsWith(c))
  };
  document.querySelectorAll("#checks li").forEach(li=>{
    li.classList.toggle("pass",!!checks[li.dataset.check]);
  });
  let label,color,pct;
  if(!pw.length){label="Start typing...";color="#c0392b";pct=0;}
  else if(entropy<28){label="Very weak";color="#c0392b";pct=14;}
  else if(entropy<45){label="Weak";color="#e67e22";pct=32;}
  else if(entropy<65){label="Fair";color="#f1c40f";pct=52;}
  else if(entropy<90){label="Strong";color="#7db35c";pct=74;}
  else if(entropy<120){label="Very strong";color="#35c48d";pct=90;}
  else{label="Excellent";color="#35c48d";pct=100;}
  $("bar").style.width=pct+"%";$("bar").style.background=color;
  $("verdict").textContent=pw.length?label:"Start typing...";
  $("verdict").style.color=color;
  $("entropy").textContent=Math.round(entropy)+" bits";
  $("len").textContent=pw.length;
  $("pool").textContent=pool;
  // Average crack time: half the keyspace at 1e10 guesses/sec.
  $("crack").textContent=pw.length?formatTime(Math.pow(2,entropy-1)/1e10):"—";
  $("warn").textContent=pen.warnings[0]||"";
}
$("pw").addEventListener("input",analyse);
$("toggle").onclick=()=>{
  const show=$("pw").type==="password";
  $("pw").type=show?"text":"password";
  $("toggle").textContent=show?"Hide":"Show";
  $("pw").focus();
};
$("clear").onclick=()=>{$("pw").value="";analyse();$("pw").focus();};
analyse();
