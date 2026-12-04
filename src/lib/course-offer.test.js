import { describe, expect, test } from "bun:test";
import { courseDiscountPercent, courseOffer, coursePricePerBag, courseSavings, individualLessonPrice } from "./course-offer";

describe("regular course prices", () => {
  test("original price is R$ 810", () => {
    expect(courseOffer.originalPrice).toBe(810);
  });
  test("complete course price is R$ 599", () => {
    expect(courseOffer.price).toBe(599);
  });
  test("savings against original price are R$ 211", () => {
    expect(courseSavings).toBe(211);
  });
  test("individual lesson price is R$ 90", () => {
    expect(individualLessonPrice).toBe(90);
  });
  test("complete course shows 26% off the original price", () => {
    expect(courseDiscountPercent).toBe(26);
  });
  test("complete course works out to R$ 66,56 per bag", () => {
    expect(coursePricePerBag).toBe(66.56);
  });
});