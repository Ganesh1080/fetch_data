async function products(){
    try{
        let data= await fetch("https://fakestoreapi.com/products");
        let jsondata=await data.json();

        let container=document.getElementById("container");
        container.innerHTML="";

        jsondata.forEach((product)=>{
            let card=document.createElement("div");
            card.classList.add("card")
            card.innerHTML=`
            <img src="${product.image}" alt="${product.title}" />
            <h3>${product.category}</h3>
            <p>${product.price}</p>
            <p>${product.description.substring(0,60)}</p>
            `;

            container.appendChild(card);
        })
    }catch(error){
        console.log("Error",error);
    }
}

document.getElementById("btn").addEventListener('click',products);