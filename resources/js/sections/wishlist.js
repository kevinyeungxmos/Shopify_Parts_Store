document.addEventListener('DOMContentLoaded', ()=>{
    const product_card_class = '.product-card'
    const wishlist_button_class = '.button-wishlist';
    const grid = document.querySelector('[grid-wishlist]');

    if(!grid){
      return
    }


  document.addEventListener('click', e => {
    const button = e.target.closest(wishlist_button_class);
    const grid =  e.target.closest('[grid-wishlist]')


    if(button){
      if(!grid){
        window.wishlist.initGrid();
      }
      else {
        const card = button?.closest(product_card_class);
        card.remove();
      }
    }
  })
})