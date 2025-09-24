import React from "react";
import { Link } from "react-router-dom";

export default function Loveoats() {
  return (
    <div className="container">
      <h1 className="text-[40px]">Why Oats?</h1>
      <h2 className="text-[24px] text-left">Healthy and nutritious</h2>
      <p className="font-light text-left">
        High in fiber, keeps you full and helps lower cholesterol. Good source
        of protein, vitamins, and minerals. Supports heart health, digestion,
        and stable energy levels.
      </p>
      <h2 className="text-[24px] text-left">Versatile in food</h2>
      <p className="font-light text-left">
        Breakfast: oatmeal, porridge, overnight oats. Baking: cookies, muffins,
        granola bars, bread. Smoothies or savory dishes: added for texture and
        nutrition.
      </p>
      <h2 className="text-[24px] text-left">Even used outside food</h2>
      <p className="font-light text-left">
        Skincare: oatmeal baths, face masks — soothes irritated skin.
      </p>
    </div>
  );
}
