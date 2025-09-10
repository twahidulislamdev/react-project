import React from "react";

const Product = ({ productClassName, title, price, imgSrc, imgAlt }) => {
  return (
    <>
      <div className={`w-[24%]  ${productClassName}`}>
        <div className="w-full h-[400px] border-2 border-gray-500 ">
          <img src={imgSrc} alt={imgAlt} />
        </div>
        <div className="mt-5">
          <h6 className="text-xl">{title}</h6>
          <p className="text-base">{price}</p>
        </div>
      </div>
    </>
  );
};

export default Product;
