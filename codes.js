/* Student codes. The site never stores names: a code opens only its own page. */
const CODES={
 "46c7755f2133274be950b6ea44022689": "lUoH9+rk7UtKMFteS1lgd6Hrc+0IEPDo0VnVRPd0nFX6kd+rMYFoll2Zju+dGuY99SPe0SZqS3Wx6clHy5RtbXqS8NifgbhL",
 "87d00400aca9a4c1603b7863a0248326": "/SReQ/FD5h7pTHd9ehfTIXvZa5ltv6ki74uJdumT0lUmZbE3Dx9U33TkHniXr7ik7+hUSKn4G0YTTKRR2yzt5zLUHyB4ko0w",
 "b03a61079e05bc3805d7e8aa7a49a8e4": "l3x2hMx3yGWt76XQa2jvqIseKS9d/pWAOvREskcDu3xQJEbcWh/2AGzgxYJ4V5o94Tk9VQHzuo9e7eZPo6FxeaRl5xCbPiUL"
};
async function openCode(code){
 const u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code.trim().toLowerCase()),'PBKDF2',false,['deriveBits']);
 const d=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:u("H7RsIJ6V/r2dKYnxjgHxCA=="),iterations:400000},k,384)),id=[...d.slice(0,16)].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(!CODES[id])return null;const b=u(CODES[id]);
 return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},await crypto.subtle.importKey('raw',d.slice(16),'AES-GCM',false,['decrypt']),b.slice(12)));
}
