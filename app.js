const btns=document.querySelectorAll(".add");

let products=JSON.parse(localStorage.getItem("cart"))||[];



btns.forEach(btn => {
	btn.addEventListener("click",(e)=>{
        console.log("click")
        let item=btn.closest(".item");
        console.log(item)
        let name=item.querySelector(".name").textContent;
        // console.log(name);
        let price = parseInt(item.querySelector(".price").textContent.replace("Rs","").trim());
        // console.log(price);
        let existing=products.find(p=>p.name==name);
        if(existing){
            existing.qty += 1;
        }else{
            products.push({ name: name , price: price,qty:1 });
        }
        // let product=products.push({ names: name , prices: price });
        // console.log(products);
        localStorage.setItem("cart",JSON.stringify(products));
        
        updateCount();
        popUp(name);

    })
});

let cartCount=document.querySelector(".cart_count");
let updateCount=()=>{

cartCount.textContent=products.reduce((sum,p)=> sum + p.qty ,0);;
} 
        updateCount();


popUp=(msg)=>{
    const tost=document.getElementById("toast");
    tost.textContent=`${msg} added to cart`;
    // console.log(msg+" Added to cart")
    tost.classList.add("show");
    
    setTimeout(()=>{
        tost.classList.remove("show");

    },1000)
    
}

const heart=document.querySelector(".fa-heart");
heart.addEventListener("click",()=>{
    console.log("cick")
    heart.classList.remove("fa-regular")
    heart.classList.add("fa-solid")
})


