const __el=()=>({style:{},classList:{add(){}},dataset:{},checked:true,textContent:'',innerHTML:'',clientWidth:800,clientHeight:600,appendChild(){},append(){},addEventListener(){},getBoundingClientRect:()=>({left:0,top:0,width:800,height:600}),remove(){},getContext:()=>new Proxy({}, {get:()=>()=>({addColorStop(){}}),set:()=>true})});
const ids={};globalThis.document={getElementById:k=>ids[k]||(ids[k]=__el()),createElement:()=>__el(),querySelector:()=>__el(),querySelectorAll:()=>[__el()]};
globalThis.devicePixelRatio=1;globalThis.ResizeObserver=class{observe(){}};globalThis.window=globalThis;
globalThis.addEventListener=globalThis.addEventListener||(()=>{});
