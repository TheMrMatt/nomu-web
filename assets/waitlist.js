// Waitlist (MAT-223): calls Supabase's public join_waitlist RPC with the publishable key.
// The function only inserts; the list cannot be read with this key.
(function(){
var URL='https://bwfkecfgorcqmpmjiqzw.supabase.co/rest/v1/rpc/join_waitlist';
var KEY='sb_publishable_JThQkBHIbKPTNxuOFTzF9A_bvRfCy57';
var lang=(document.documentElement.lang||'en').slice(0,2);
document.querySelectorAll('form[data-waitlist]').forEach(function(f){
 var btn=f.querySelector('button'),label=btn.textContent,msg=f.nextElementSibling;
 function say(text,err){if(!msg)return;msg.classList.toggle('err',!!err);msg.textContent=text}
 function done(){f.dataset.state='done';btn.textContent=f.dataset.done;f.email.readOnly=true;say(f.dataset.thanks)}
 f.addEventListener('submit',function(e){
  e.preventDefault();
  if(f.dataset.state)return;
  if(f.nomu_hp_field.value){done();return}
  f.dataset.state='busy';btn.textContent=f.dataset.busy;
  fetch(URL,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify({p_email:f.email.value.trim(),p_locale:lang})})
   .then(function(r){if(r.ok)return done();delete f.dataset.state;btn.textContent=label;say(r.status===400?f.dataset.invalid:f.dataset.error,true)})
   .catch(function(){delete f.dataset.state;btn.textContent=label;say(f.dataset.error,true)});
 });
});
})();
