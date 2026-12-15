document.addEventListener('DOMContentLoaded',function(){
const box=document.querySelector('[data-purchase-options]');if(!box)return;
const {product:name, format='Gummies', pack='60 gummies / bottle reference',
  confirm='elemental magnesium per serving and full ingredients'}=box.dataset;
const strips=format==='Oral Strips';
const unit=strips?'boxes':'bottles';
const branding=strips?'Own retail box':'Own bottle label';
box.innerHTML='<h2>Plan your purchase</h2><p>Format: '+format+'. Choose a starting point; final specifications and availability require confirmation.</p><div class="purchase-grid"><label>Pack reference<select data-field="pack"><option>'+pack+'</option><option>Other pack - please advise</option></select></label><label>Purchase route<select data-field="route"><option>Please advise</option><option>Ready stock</option><option>Private label</option><option>OEM / ODM review</option></select></label><label>Packaging preference<select data-field="packaging"><option>Please advise</option><option>Existing-brand packaging</option><option>'+branding+'</option><option>Other packaging review</option></select></label><label>Estimated '+unit+' (optional)<input data-field="quantity" type="number" min="1" max="10000000" inputmode="numeric"></label></div><p>Ask about '+confirm+'. Sample costs and international freight are quoted separately.</p><div class="actions"><a class="btn primary" data-action="quote">Request a Quote</a><a class="btn" data-action="sample">Request Samples</a><a class="btn" data-action="label">Discuss Private Label</a><a class="btn" data-action="email">Email Your Requirements</a><a class="btn" data-action="whatsapp" target="_blank" rel="noopener">WhatsApp Inquiry</a></div>';

function refresh(){
  const get=k=>box.querySelector('[data-field="'+k+'"]').value;
  const qty=box.querySelector('[data-field="quantity"]');
  box.querySelectorAll('[data-action]').forEach(a=>{
    const action=a.dataset.action;
    const route=action==='label'?'Private label':get('route');
    const request=action==='sample'?'Ingredients and samples':action==='label'?'Private label and carton':'Quote breakdown';
    const brief=[name,'Format: '+format,'Pack reference: '+get('pack'),'Purchase route: '+route,
      'Packaging: '+get('packaging'),'Estimated '+unit+': '+(qty.validity.valid&&qty.value?qty.value:'Please advise'),
      'Request: '+(action==='sample'?'sample options and charges':action==='label'?'private-label project review':'pilot order and tiered pricing'),
      'Please confirm '+confirm+', available documents, MOQ and international freight.',
      'Destination country / postal code:'].join('\n');
    if(action==='email'){
      a.href='mailto:supplements@weeyar.com?subject='+encodeURIComponent('B2B enquiry: '+name)+'&body='+encodeURIComponent(brief.replace(/\n/g,'\r\n'));
    }else if(action==='whatsapp'){
      a.href='https://wa.me/8613802837662?'+new URLSearchParams({text:brief});
    }else{
      a.href='/contact?'+new URLSearchParams({product:name,category:format,request,purchase_brief:brief})+'#quote';
    }
  });
}
box.addEventListener('input',refresh);
box.addEventListener('change',refresh);
window.addEventListener('pageshow',refresh);
refresh();
});