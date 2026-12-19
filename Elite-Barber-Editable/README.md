# Elite Barber website

A multi-page static website made with HTML, CSS and JavaScript. Preview `index.html`. Upload the complete `outputs` folder to publish; preserve this structure:

```text
outputs/
  index.html
  about.html
  services.html
  contact.html
  assets/
    css/style.css
    js/script.js
    images/   (put your shop photos here)
```

## Prices

Edit the haircut menu in `services.html` and the matching options in the distance calculator in `contact.html`. Current example prices are adult haircut ₦15,000; boys under 12 ₦10,000; girls haircut ₦15,000; adult fade ₦18,000; boys fade ₦12,000; girls trim/style ₦18,000; beard sculpt ₦10,000; adult cut and beard ₦25,000. Change these to your actual prices before publishing.

## Home visits and distance price

On the Contact page, the customer enters their own area. The calculator looks up the road route from Egbeda, Lagos and adds the sample travel charge of ₦200 per road kilometre, rounded up to the next ₦500. Change `200` in `assets/js/script.js` to your own rate. This estimate needs internet access and should be confirmed when booking.

## Your photos

Add your images to `assets/images/`. The current gallery uses online Unsplash image URLs. To use your own local photos, update each image `src` in `index.html` to a path such as `assets/images/shop-front.jpg`. See `assets/images/README.txt`.

## Publish online

Put the full `outputs` folder on a static hosting service such as [Netlify Drop](https://app.netlify.com/drop). Keep all HTML files and the `assets` folder together so page navigation, styles, scripts, and photos work.
