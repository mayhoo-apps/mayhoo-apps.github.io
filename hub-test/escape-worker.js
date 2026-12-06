import*as o from"./js/engine.js";onmessage=a=>{const{n:e,seed:s}=a.data;postMessage({n:e,seed:s,lot:JSON.parse(o.escapeGen(e,s))})};
