//justforyou.js -URL က ?id=Aကိုဖတ်ပြိး product.json က  data ကို render လုပ်
const params = new URLSearchParams(location.search);
const id = params.get('id');

 const list = document.getElementById('justforyou-list');
  
 fetch('./dummys/justforyou.json')
 .then(r => r.json())
 .then(data => {
    const products = (id && data[id]) ? data[id] : [];
    list.innerHTML = products.map(p => `
        <div class="w-full h-auto mx-3 border border-white hover:border-pink-800 rounded-xl mb-3">
                            <img src="${p.image}" alt="${p.name}"
                                class="object-contain w-full rounded-xl">
                            <div class="mx-3 mt-2">
                                <p class="text-sm truncate">${p.name}</p>
                                <p class="text-sm">${p.name1}</p>
                                <div class="flex">
                                    <p class="text-sm text-pink-500 mt-1">${p.name2}</p>
                                    <p class="text-xl text-pink-600">${p.name3}</p>
                                    <p class="text-xs text-pink-600 mt-1 mx-1">${p.name4}</p>
                                </div>
                                <p>$17.61%</p>
                                <div class="flex">
                                    <img src="${p.icon}" alt="${p.name}">

                                    <p class="text-xs">${p.name5}</p>
                                </div>

                            </div>
                        </div>
        `).join('');
 }).catch(err => {
    console.error(err);
 });