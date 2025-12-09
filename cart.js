let products = JSON.parse(localStorage.getItem("cart")) || [];

const ol=document.querySelector(".cart_list");
renderCart=()=>{

    const SubTotal=document.querySelector(".total");
    ol.innerHTML = "";
     
    let total=0;
    products.forEach((item,index)=>{
        let li = `
            <li>
                ${item.name} — Qty: ${item.qty} — ₹${item.price}
                <button class="remove" data-index="${index}">Remove</button>
            </li>
        `;
        ol.insertAdjacentHTML("beforeend",li);
        total+=item.price*item.qty;
        
    })
    SubTotal.textContent=`Total Amount: ${total}`;
    
}

// remove handler
ol.addEventListener("click",(e)=>{
        if(e.target.classList.contains("remove")){
                let index = e.target.dataset.index;
        products.splice(index,1);
        localStorage.setItem("cart", JSON.stringify(products));
        renderCart();
    }
});

// initial render
renderCart();
