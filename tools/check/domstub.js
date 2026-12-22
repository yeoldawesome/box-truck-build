const mk=()=>({setAttribute(){},appendChild(){},style:{},textContent:''});
globalThis.document={getElementById:()=>mk(),createElementNS:()=>mk()};
