export const courseOffer = {
  originalPrice: 810,
  price: 599,
};

export const courseSavings = courseOffer.originalPrice - courseOffer.price;
export const individualLessonPrice = 90;
export const courseDiscountPercent = Math.round((courseSavings / courseOffer.originalPrice) * 100);
export const coursePricePerBag = Math.round((courseOffer.price / 9) * 100) / 100;
