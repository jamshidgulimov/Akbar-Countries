let ul = document.getElementById('ul')
let inp = document.getElementById('inp')

let request = new XMLHttpRequest()

request.addEventListener('readystatechange', ()=>{
    if(request.readyState == 4){
        let data = JSON.parse(request.responseText)
        console.log(data);

        data.forEach((item)=>{
             let name = item.name.common
            ul.innerHTML += `<li class="card"> 
            <img src=${item.flags.png} />
            <h2>${name}</h2>     
            </li>`
        })
    } 

    inp.addEventListener('input', ()=>{
        let card = document.querySelectorAll('.card')
        
        card.forEach((item)=>{
            let name = item.lastElementChild.textContent.toLowerCase()            
            if(name.includes(inp.value.toLowerCase())){
                item.classList.remove('hidden')
            }else{
               item.classList.add('hidden')
            }
        })
        
    })
})

request.open('GET', 'https://restcountries.com/v3.1/all?fields=name,flags')
request.send()
