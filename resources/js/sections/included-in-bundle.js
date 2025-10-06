document.addEventListener('DOMContentLoaded', function() {
    const bundle = document.querySelector('.bundle-info');
    setTimeout(() => {
        if (bundle) {
            const reviews = bundle.querySelector('.reviews');
            const reviewsAmount = reviews.querySelector('.bv_numReviews_component_container .bv_text');
            if (reviewsAmount) {
                
                if( reviewsAmount.textContent == '(0)') {
                    reviews.style.display = 'none';
                }
            } 
        }
    }, 1500);
});