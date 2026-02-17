import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../Theme/ThemeContent";
import '../../Components/Prodect.css'

function Products() {
  const [Product, SetProduct] = useState([]);
  const [Error, SetError] = useState();
  const [Visible, SetVisible] = useState({});
  const location = useLocation();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const themeClass = isDark ? "bg-dark text-white" : "bg-light text-warning";

  const navigate = useNavigate();

  const goToProductDetail = (productId) => {
    navigate(`/product-dect/${productId}`);
  };

  const fetchproduct = async () => {
    try {
      const resp = await axios.get("https://fakestoreapi.com/products");

      SetProduct(resp.data);
    } catch (Error) {
      SetError(Error.Message);
    }
  };

  useEffect(() => {
    fetchproduct();
  }, []);

  const toggleDescription = (id) => {
    SetVisible((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  //  get search Query From url
  const query = new URLSearchParams(location.search).get("search") || "";

  //  Filter data Based on the search Query

  const filteredData = Product.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  if (Error) return <p>Error: {Error}</p>;

  function handleSearch(e) {
    const searchTerm = e.target.value;
    navigate(`?search=${searchTerm}`);
  }

  return (
    <>
      <div className="products-title "
        // style={{ textAlign: "center", fontSize: "20px", background: "orange" }}
      >
        Products
      </div>
      <div className={`${themeClass} mb-4 d-flex justify-content-center`}>
  <input
    type="text"
    className={`form-control w-50 margin-top-50  ${isDark ? "bg-dark mysearch" : "bg-light mynotsearch"}`}
    placeholder="Search for a product ..."
    value={query}
    onChange={handleSearch}
style={{marginTop:'30px ',color:'black'}}  />
</div>



      <div className={`${themeClass} container-fluid mt-4`}>
        {
          filteredData.length>0 ? (
            <div className="row row-cols-1 row-cols-md-3 g-4">
          {filteredData.map((product) => (
            <div className="col" key={product.id}>
              <div
                className={`card h-100 ${
                  isDark ? "bg-info text-white" : "bg-danger text-primary"
                }`}
              >
                <img
                  src={product.image}
                  className="card-img-top p-3"
                  alt={product.title}
                  style={{ height: "250px", objectFit: "contain" }}
                />

                <div className="card-body">
                  <h5 className="card-title  ">{product.title}</h5>
                  {Visible[product.id] && (
                    <p className="card-text">{product.description}</p>
                  )}
                </div>

                <div className="card-footer">
                  <strong className="text-success">${product.price}</strong>
                  <button
                    className="btn btn-primary btn-sm float-end"
                    onClick={() => goToProductDetail(product.id)}
                  >
                    Buy me
                  </button>
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => toggleDescription(product.id)}
                  >
                    {Visible[product.id] ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
          ): <p><p className="no-products">No Products Found 😔</p></p>
        }
      </div>
    </>
  );
}

export default Products;
