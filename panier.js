
const NameInput = document.getElementById('nompro');
const QuantityInput = document.getElementById('quantitepro');
const addBtn = document.getElementById('btn');
const cartItems = document.getElementById('cart-items');
const totalArticlesSpan = document.getElementById('total-articles');
const emptyMessage = document.getElementById('empty-message');
let totalArticles = 0;


addBtn.addEventListener("click",addProduct);

function addProduct(){
    const name = NameInput.value;
    const quantity = QuantityInput.value;
    if(name==="" || quantity===""){
        alert("Please enter product name and quantity.");
        return;
    }

    emptyMessage.textContent="";

    const product = document.createElement("li");
    product.name=name;
    product.quantity=+quantity;
    product.innerText=name + " - Quantity: " + quantity;
    
    cartItems.appendChild(product);
    totalArticles += +quantity;
    totalArticlesSpan.innerText=totalArticles;

    const btnPlus=document.createElement("button");
    btnPlus.textContent="+";
    product.appendChild(btnPlus);

    const btnMinus = document.createElement("button");
    btnMinus.textContent = "-";
    product.appendChild(btnMinus);

    const btndelete=document.createElement("button");
    btndelete.textContent="Supprimer";
    product.appendChild(btndelete);

    btnPlus.addEventListener("click",()=>{

        product.quantity=product.quantity+1;
        totalArticles = totalArticles +1;

        totalArticlesSpan.innerText = totalArticles;

        product.innerText=product.name + " - Quantity: " + product.quantity;
        product.appendChild(btnPlus);
        product.appendChild(btnMinus);
        product.appendChild(btndelete);
       
       }
    );


    btnMinus.addEventListener("click",()=>{
        if(product.quantity>1){
            product.quantity=product.quantity-1;
            totalArticles=totalArticles -1;
            
            product.innerText=product.name + " - Quantity: " + product.quantity;
            product.appendChild(btnPlus);
            product.appendChild(btnMinus);
            product.appendChild(btndelete);
            
       }
       else{
        totalArticles -= product.quantity;
        cartItems.removeChild(product);

        if(cartItems.children.length===0){
            emptyMessage.textContent="Votre panier est vide";
        }
       }
       totalArticlesSpan.innerText = totalArticles;
    });

    

    btndelete.addEventListener("click",()=>{
        totalArticles -= product.quantity;
        totalArticlesSpan.innerText = totalArticles;
        cartItems.removeChild(product);
       
        
        if(cartItems.children.length===0){
            emptyMessage.textContent="Votre panier est vide";
        }
    });

    NameInput.value = "";
    QuantityInput.value = "";
}

