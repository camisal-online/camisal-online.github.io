/* Student codes. The site never stores names: a code opens only its own page. */
const CODES={
 "0aaa3b2770a71589b007835e1250e305": "/PiHkDdGRzG39gjx2rluil6pCkQ6Cr4NBbWT8fziW+XqRCgfUxQ7d3obSvy+kFnvmndUYzcBVXXJ4uU955jFTeTAlE56vHdM",
 "c490a0ed0ad5a3a660c2faabe0a66e3b": "He/DZVj4p8yCZ/jlc4g/crruSb1rhCSF/bPDYzE2y5W0GQXY4JN6Ipdwq0fXKvFsqi3Myxwu+L2yR6OalWGbrRVBm9aGwOnD",
 "dc68a9d2723de6ad00a1e937ff8441f9": "HQ0W7QHLBIflug3GmP6Qh8RhBit3da1rCbPNcPp4CqeXoNpkQ9ZRfOaOaAaCngqVQPHZuwspvgYPVJs4LXrpOJGW4fnZCkFe"
};
async function openCode(code){
 const u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code.trim().toLowerCase()),'PBKDF2',false,['deriveBits']);
 const d=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:u("H7RsIJ6V/r2dKYnxjgHxCA=="),iterations:400000},k,384)),id=[...d.slice(0,16)].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(!CODES[id])return null;const b=u(CODES[id]);
 return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},await crypto.subtle.importKey('raw',d.slice(16),'AES-GCM',false,['decrypt']),b.slice(12)));
}
