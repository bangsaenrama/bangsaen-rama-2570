var API = 'https://script.google.com/macros/s/AKfycbzWhaGIos5trMKBThxgfqrY7Mzr3iMDiR6ttwQvoevFhOFWAigQbUKZRPa89NrL51hH/exec';
function api(body){
  return fetch(API, {method:'POST', headers:{'Content-Type':'text/plain'}, body:JSON.stringify(body)})
    .then(function(r){ return r.json(); })
    .then(function(r){ if(!r.ok) throw new Error(r.error); return r; });
}
