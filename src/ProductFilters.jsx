import { useState } from "react";

function ProductFilters() {
const products = [
  { id: 1, name: "Samsung S24", price: 500, category: "Phones", brand: "Samsung" },
  { id: 2, name: "iPhone 15", price: 900, category: "Phones", brand: "Apple" },
  { id: 3, name: "HP Laptop", price: 700, category: "Laptops", brand: "HP" },
  { id: 4, name: "Dell Laptop", price: 600, category: "Laptops", brand: "Dell" },
];


const [category, setCategory] = useState("All");
const [minPrice, setMinPrice] = useState(100);
const [brand, setBrand] = useState("All");
const [sortOrder, setSortOrder] = useState("lowest");

const filteredPrroducts = products.filter((product) => {
  return (
    (category === "All" || product.category === category) &&
    product.price > minPrice &&
    (brand === "All" || product.brand === "brand")
  )
});

const sortedProducts = [...filteredPrroducts].sort(
  (a, b) => {
    return (
      sortOrder === "lowest" ?
      a.price - b.price :
      b.price - a.price
    )
  }
);

const mappedProducts = sortedProducts.map((product) => {
  return (
    <li key={product.id}>
      {product.name} - {product.price} - {product.brand}
    </li>
  )
});

function handleCategory(event) {
setCategory(event.target.value)
};

function handleMinPrice(event) {
setMinPrice(Number(event.target.value))
}

function handleBrand(event) {
  setBrand(event.target.value)
}

function handleSorting(event) {
  setSortOrder(event.target.value)
}

function handleReset() {
  setCategory("All");
  setMinPrice(100);
  setBrand("All");
  setSortOrder("lowest");
}

  return (
<>
<h2>Our Products</h2>
<div>
  <label htmlFor="category">Category: </label>
  <select name="category" value={category} onChange={handleCategory}>
    <option value="All">All Categories</option>
    <option value="Phones">Phones</option>
    <option value="Laptops">Laptops</option>
  </select>
</div>

<div>

  <label htmlFor="prices">Minimum Price</label>
<select name="price" value={minPrice} onChange={handleMinPrice}>
  <option value="500">500</option>
  <option value="900">900</option>
  <option value="700">700</option>
  <option value="600">600</option>
</select>
</div>

<div>
<label htmlFor="brand">All Brands</label>
<select name="brand" value={brand} onChange={handleBrand}>
  <option value="All">Brands</option>
<option value="Samsung">Samsung</option>
<option value="Apple">Apple</option>
<option value="HP">HP</option>
<option value="Dell">Dell</option>
</select>
</div>

<div>
  <select name="sort" value={sortOrder} onChange={handleSorting}>
    <option value="lowest">Lowest Prices</option>
        <option value="highest">Highest Prices</option>

  </select>
</div>


<button onClick={handleReset}>Reset Filters</button>

<div>{
    sortedProducts.length > 0 ?
    <ul>
      {mappedProducts}
      </ul> :
      "No match found!"
  }</div>
  



</>



  )
}

export default ProductFilters






































// import { useState } from "react";

// function ProductFilters() {

//   // STEP 1: Our products array
//   const products = [
//     { id: 1, name: "Samsung S24", price: 500, category: "Phones", brand: "Samsung" },
//     { id: 2, name: "iPhone 15", price: 900, category: "Phones", brand: "Apple" },
//     { id: 3, name: "HP Laptop", price: 700, category: "Laptops", brand: "HP" },
//     { id: 4, name: "Dell Laptop", price: 600, category: "Laptops", brand: "Dell" },
//   ];

//   // STEP 2: Our filter states
//   const [category, setCategory] = useState("All");
//   const [maxPrice, setMaxPrice] = useState(1000);
//   const [brand, setBrand] = useState("All");
//   const [sortOrder, setSortOrder] = useState("lowest");

//   // STEP 3: Filter the products
//   const filteredProducts = products.filter((product) => {
//     return (
//       (category === "All" || product.category === category) &&
//       product.price <= maxPrice &&
//       (brand === "All" || product.brand === brand)
//     );
//   });

//   // STEP 4: Sort the filtered products
//   const sortedProducts = [...filteredProducts].sort((a, b) => {
//     return sortOrder === "lowest"
//       ? a.price - b.price
//       : b.price - a.price;
//   });

//   // STEP 5: Reset all filters
//   function resetFilters() {
//     setCategory("All");
//     setMaxPrice(1000);
//     setBrand("All");
//     setSortOrder("lowest");
//   }

//   // STEP 6: Display everything
//   return (
//     <div>
//       <h2>Our Products</h2>

//       <div>
//         <label>Category:</label>
//         <select
//           value={category}
//           onChange={(event) => setCategory(event.target.value)}
//         >
//           <option value="All">All Categories</option>
//           <option value="Phones">Phones</option>
//           <option value="Laptops">Laptops</option>
//         </select>
//       </div>

//       <div>
//         <label>Maximum Price:</label>
//         <select
//           value={maxPrice}
//           onChange={(event) => setMaxPrice(Number(event.target.value))}
//         >
//           <option value={500}>$500</option>
//           <option value={700}>$700</option>
//           <option value={1000}>$1000</option>
//         </select>
//       </div>

//       <div>
//         <label>Brand:</label>
//         <select
//           value={brand}
//           onChange={(event) => setBrand(event.target.value)}
//         >
//           <option value="All">All Brands</option>
//           <option value="Samsung">Samsung</option>
//           <option value="Apple">Apple</option>
//           <option value="HP">HP</option>
//           <option value="Dell">Dell</option>
//         </select>
//       </div>

//       <div>
//         <label>Sort by:</label>
//         <select
//           value={sortOrder}
//           onChange={(event) => setSortOrder(event.target.value)}
//         >
//           <option value="lowest">Lowest Price</option>
//           <option value="highest">Highest Price</option>
//         </select>
//       </div>

//       <button onClick={resetFilters}>
//         Clear Filters
//       </button>

//       <h3>Available Products</h3>

//       {sortedProducts.length > 0 ? (
//         <ul>
//           {sortedProducts.map((product) => (
//             <li key={product.id}>
//               {product.name} - ${product.price} - {product.brand}
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No products match your filters.</p>
//       )}

//     </div>
//   );
// }

// export default ProductFilters;