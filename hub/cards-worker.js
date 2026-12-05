import*as s from"./js/engine.js";onmessage=e=>{const{id:r,game:t,save:l}=e.data;let a=null;try{s.cardsStart(t,"",0,l),a=JSON.parse(s.cardsOwl())}catch{a=null}postMessage({id:r,adv:a})};
