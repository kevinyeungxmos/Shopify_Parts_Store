// webpack.mix.js
let mix = require("laravel-mix");
mix.sourceMaps()

// mix.js('resources/js/vendor/swiper.js', 'assets/swiper.min.js')
//    .webpackConfig({
//       output: {
//          libraryTarget: 'umd',
//       },
//       externals: {
//          swiper: 'Swiper',
//       },
//    });

// JS ---
mix.js("resources/js/critical.js", "assets/critical.min.js");
mix.js("resources/js/vendor/swiper.js", "assets/swiper.min.js");
mix.js("resources/js/qf/cart.js", "assets/cart.min.js");
mix.js("resources/js/vendor/fuse.js", "assets/fuse.min.js");

// Section js
mix.js("resources/js/sections/recommended-products.js", "assets/recommended-products.min.js");
mix.js("resources/js/sections/recently-viewed.js", "assets/recently-viewed.min.js");
mix.js("resources/js/sections/v3-collection-grid.js", "assets/v3-collection-grid.min.js");
mix.js("resources/js/sections/gt-text-video.js", "assets/gt-text-video.min.js");
mix.js("resources/js/sections/wishlist.js", "assets/wishlist.min.js");
mix.js("resources/js/sections/manual-archive-filtering.js", "assets/manual-archive-filtering.min.js");
mix.js("resources/js/sections/product-information.js", "assets/product-information.min.js");
mix.js("resources/js/sections/gt-grouped-collection-grid.js", "assets/gt-grouped-collection-grid.min.js");
mix.js("resources/js/sections/included-in-bundle.js", "assets/included-in-bundle.min.js");
// mix.js("resources/js/sections/gt-enquiry-form.js", "assets/gt-enquiry-form.min.js");

// Snippet js
mix.js("resources/js/vendor/fslightbox.min.js", "assets/fslightbox.min.js");
mix.js("resources/js/snippets/predictive-search.js", "assets/predictive-search.min.js");
mix.js("resources/js/snippets/live-chat.js", "assets/live-chat.min.js");

// Page js
mix.js("resources/js/shopify/addresses.js", "assets/addresses.min.js");

// STYLES ---
mix.sass("resources/scss/global.scss", "assets/global.min.css");

// Snippet styles
mix.sass("resources/scss/snippet.scss", "assets/snippet.min.css");

// Page styles
mix.sass("resources/scss/modules/pages/404.scss", "assets/page-404.min.css");
mix.sass("resources/scss/modules/pages/basket.scss", "assets/page-basket.min.css");
mix.sass("resources/scss/modules/pages/policies.scss", "assets/page-policies.min.css");
mix.sass("resources/scss/modules/pages/register.scss", "assets/page-register.min.css");
mix.sass("resources/scss/modules/pages/login.scss", "assets/page-login.min.css");
mix.sass("resources/scss/modules/pages/account.scss", "assets/page-account.min.css");
mix.sass("resources/scss/modules/pages/addresses.scss", "assets/page-addresses.min.css");

// Section styles
mix.sass("resources/scss/modules/sections/main-search.scss", "assets/section-main-search.min.css");
mix.sass("resources/scss/modules/sections/contact.scss", "assets/section-contact.min.css");
mix.sass("resources/scss/modules/sections/v2-wishlist.scss", "assets/section-v2-wishlist.min.css");

mix.sass("resources/scss/modules/sections/v2-main-article.scss", "assets/section-v2-main-article.min.css");
mix.sass("resources/scss/modules/sections/v2-main-list-collections.scss", "assets/section-v2-main-list-collections.min.css");
mix.sass("resources/scss/modules/sections/v2-header.scss", "assets/section-v2-header.min.css");
mix.sass("resources/scss/modules/sections/v2-cta-banner.scss", "assets/section-v2-cta-banner.min.css");
mix.sass("resources/scss/modules/sections/v2-full-width-image.scss", "assets/section-v2-full-width-image.min.css");
mix.sass("resources/scss/modules/sections/v2-article-grid.scss", "assets/section-v2-article-grid.min.css");
mix.sass("resources/scss/modules/sections/v2-page-header-text-image.scss", "assets/section-v2-page-header-text-image.min.css");
mix.sass("resources/scss/modules/sections/v2-main-product.scss", "assets/section-v2-main-product.min.css");
mix.sass("resources/scss/modules/sections/v2-usp-banner.scss", "assets/section-usp-banner.min.css");
mix.sass("resources/scss/modules/sections/v2-hero-slider.scss", "assets/section-v2-hero-slider.min.css");
mix.sass("resources/scss/modules/sections/v2-footer.scss", "assets/section-v2-footer.min.css");
mix.sass("resources/scss/modules/sections/v2-collection-grid.scss", "assets/section-v2-collection-grid.min.css");
mix.sass("resources/scss/modules/sections/v2-featured-collections.scss", "assets/section-v2-featured-collections.min.css");
mix.sass("resources/scss/modules/sections/v2-text-image.scss", "assets/section-v2-text-image.min.css");
mix.sass("resources/scss/modules/sections/v2-text.scss", "assets/section-v2-text.min.css");
mix.sass("resources/scss/modules/sections/v2-announcement-bar.scss", "assets/section-v2-announcement-bar.min.css");
mix.sass("resources/scss/modules/sections/v2-article-slider.scss", "assets/section-v2-article-slider.min.css");
mix.sass("resources/scss/modules/sections/v2-contact-form.scss", "assets/section-v2-contact-form.min.css");
mix.sass("resources/scss/modules/sections/v2-testimonials.scss", "assets/section-v2-testimonials.min.css");
mix.sass("resources/scss/modules/sections/v2-reviews.scss", "assets/section-v2-reviews.min.css");
mix.sass("resources/scss/modules/sections/v2-newsletter.scss", "assets/section-v2-newsletter.min.css");
mix.sass("resources/scss/modules/sections/v2-instagram-gallery.scss", "assets/section-v2-instagram-gallery.min.css");
mix.sass("resources/scss/modules/sections/v2-grouped-collections.scss", "assets/section-v2-grouped-collections.min.css");
mix.sass("resources/scss/modules/sections/v2-recommended-products.scss", "assets/section-v2-recommended-products.min.css");
mix.sass("resources/scss/modules/sections/v2-featured-products.scss", "assets/section-v2-featured-products.min.css");
mix.sass("resources/scss/modules/sections/v2-page-header.scss", "assets/section-v2-page-header.min.css");
mix.sass("resources/scss/modules/sections/v2-product-information.scss", "assets/section-v2-product-information.min.css");
mix.sass("resources/scss/modules/sections/v2-main-search.scss", "assets/section-v2-main-search.min.css");
mix.sass("resources/scss/modules/sections/v2-cart.scss", "assets/section-v2-cart.min.css");
mix.sass("resources/scss/modules/sections/v2-meet-the-team.scss", "assets/section-v2-meet-the-team.min.css");
mix.sass("resources/scss/modules/sections/v2-hero-collection-slider.scss", "assets/section-v2-hero-collection-slider.min.css");
mix.sass("resources/scss/modules/sections/v2-faq-grid.scss", "assets/section-v2-faq-grid.min.css");
mix.sass("resources/scss/modules/sections/v2-faqs.scss", "assets/section-v2-faqs.min.css");
mix.sass("resources/scss/modules/sections/v2-predictive-search.scss", "assets/section-v2-predictive-search.min.css");
mix.sass("resources/scss/modules/sections/v2-recently-viewed.scss", "assets/section-v2-recently-viewed.min.css");
mix.sass("resources/scss/modules/sections/v2-collection-slider.scss", "assets/section-v2-collection-slider.min.css");
mix.sass("resources/scss/modules/sections/v2-video.scss", "assets/section-v2-video.min.css");
mix.sass("resources/scss/modules/sections/gt-multi-collection-accordion.scss", "assets/section-gt-multi-collection-accordion.min.css");

mix.sass("resources/scss/modules/sections/gt-hero-slider.scss", "assets/section-gt-hero-slider.min.css");
mix.sass("resources/scss/modules/sections/gt-usp-banner.scss", "assets/section-gt-usp-banner.min.css");

mix.sass("resources/scss/modules/sections/gt-header.scss", "assets/section-gt-header.min.css");
mix.sass("resources/scss/modules/sections/gt-announcement-bar.scss", "assets/section-gt-announcement-bar.min.css");


mix.sass("resources/scss/modules/sections/gt-featured-products.scss", "assets/section-gt-featured-products.min.css");

// New sections
mix.sass("resources/scss/modules/sections/v3-full-width-text-image.scss", "assets/section-v3-full-width-text-image.min.css");
mix.sass("resources/scss/modules/sections/v3-usp-banner.scss", "assets/section-v3-usp-banner.min.css");

// GT sections
mix.sass("resources/scss/modules/sections/gt-collection-grid.scss", "assets/section-gt-collection-grid.min.css");
mix.sass("resources/scss/modules/sections/gt-cart.scss", "assets/section-gt-cart.min.css");
mix.sass("resources/scss/modules/sections/gt-faqs.scss", "assets/section-gt-faqs.min.css");
mix.sass("resources/scss/modules/sections/gt-main-search.scss", "assets/section-gt-main-search.min.css");
mix.sass("resources/scss/modules/sections/gt-predictive-search.scss", "assets/section-gt-predictive-search.min.css");
mix.sass("resources/scss/modules/sections/gt-text-video.scss", "assets/section-gt-text-video.min.css");
mix.sass("resources/scss/modules/sections/gt-main-article.scss", "assets/section-gt-main-article.min.css");
mix.sass("resources/scss/modules/sections/gt-page.scss", "assets/section-gt-page.min.css");
mix.sass("resources/scss/modules/sections/gt-wishlist.scss", "assets/section-gt-wishlist.min.css");
mix.sass("resources/scss/modules/sections/gt-newsletter.scss", "assets/section-gt-newsletter.min.css");
mix.sass("resources/scss/modules/sections/gt-footer.scss", "assets/section-gt-footer.min.css");
mix.sass("resources/scss/modules/sections/gt-cta-banner.scss", "assets/section-gt-cta-banner.min.css");
mix.sass("resources/scss/modules/sections/gt-recently-viewed.scss", "assets/section-gt-recently-viewed.min.css");
mix.sass("resources/scss/modules/sections/gt-article-slider.scss", "assets/section-gt-article-slider.min.css");
mix.sass("resources/scss/modules/sections/gt-manual-archive.scss", "assets/section-gt-manual-archive.min.css");
mix.sass("resources/scss/modules/sections/gt-article-grid.scss", "assets/section-gt-article-grid.min.css");
mix.sass("resources/scss/modules/sections/gt-product-information.scss", "assets/section-gt-product-information.min.css");
mix.sass("resources/scss/modules/sections/gt-grouped-collection-grid.scss", "assets/section-gt-grouped-collection-grid.min.css");
mix.sass("resources/scss/modules/sections/gt-collection-slider.scss", "assets/section-gt-collection-slider.min.css");
mix.sass("resources/scss/modules/sections/gt-main-product.scss", "assets/section-gt-main-product.min.css");
mix.sass("resources/scss/modules/sections/gt-text-image-slider.scss", "assets/section-gt-text-image-slider.min.css");
mix.sass("resources/scss/modules/sections/gt-contact-page.scss", "assets/section-gt-contact-page.min.css");
mix.sass("resources/scss/modules/sections/gt-page-header.scss", "assets/section-gt-page-header.min.css");
mix.sass("resources/scss/modules/sections/gt-text.scss", "assets/section-gt-text.min.css");
mix.sass("resources/scss/modules/sections/gt-faq-group-accordions.scss", "assets/section-gt-faq-group-accordions.min.css");
mix.sass("resources/scss/modules/sections/gt-collection-header.scss", "assets/section-gt-collection-header.min.css");
mix.sass("resources/scss/modules/sections/gt-included-in-bundle.scss", "assets/section-gt-included-in-bundle.min.css");
mix.sass("resources/scss/modules/sections/gt-collection-more-information.scss", "assets/section-gt-collection-more-information.min.css");
mix.sass("resources/scss/modules/sections/gt-form.scss", "assets/section-gt-form.min.css");
mix.sass("resources/scss/modules/sections/gt-recommended-products.scss", "assets/section-gt-recommended-products.min.css");
mix.sass("resources/scss/modules/sections/gt-special-offer-banner.scss", "assets/section-gt-special-offer-banner.min.css");
mix.sass("resources/scss/modules/sections/gt-hero-alt-one.scss", "assets/section-gt-hero-alt-one.min.css");
mix.sass("resources/scss/modules/sections/gt-store-locator.scss", "assets/section-gt-store-locator.min.css");
mix.sass("resources/scss/modules/sections/gt-parts-finder.scss", "assets/section-gt-parts-finder.min.css");
mix.sass("resources/scss/modules/sections/gt-product-reviews.scss", "assets/section-gt-product-reviews.min.css");
mix.sass("resources/scss/modules/sections/sf-contact-us-form.scss", "assets/section-sf-contact-us-form.min.css");
mix.sass("resources/scss/modules/sections/gt-vendor-sign-up.scss", "assets/section-gt-vendor-sign-up.min.css");
