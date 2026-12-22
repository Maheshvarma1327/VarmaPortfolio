const form=document.querySelector('#messageForm');
form.addEventListener('input',e=>e.target.setCustomValidity(''));
form.addEventListener('submit',e=>{
 e.preventDefault();
 const {sender,reply,note}=form.elements;
 for(const input of [sender,note])if(!input.value.trim()){input.setCustomValidity('Please enter some text.');input.reportValidity();return}
 const to='maheshvarma603@gmail.com',name=sender.value.trim();
 const subject=encodeURIComponent('Portfolio enquiry from '+name);
 const body=encodeURIComponent(note.value.trim()+'\n\n'+name+'\n'+reply.value.trim());
 form.querySelector('output').textContent='Your message stays here if the draft doesn’t open. You can try the other option or copy my email address.';
 if(e.submitter?.value==='gmail')window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+subject+'&body='+body,'_blank','noopener,noreferrer');
 else location.href='mailto:'+to+'?subject='+subject+'&body='+body;
});
