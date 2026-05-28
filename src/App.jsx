import React, { useEffect, useState } from "react";

export default function App() {
  const defaultProducts = [
    { category: "ADAPTER SLEEVES", sizes: [] },
    { category: "WITHDRAWAL SLEEVES", sizes: [] },
    { category: "LOCK NUTS", sizes: [] },
    { category: "HYDRAULIC NUTS", sizes: [] },
    { category: "PLUMMER BLOCKS", sizes: [] },
    { category: "LOCK WASHERS", sizes: [] },
  ];

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("inventory");
    return saved
      ? JSON.parse(saved)
      : defaultProducts;
  });

  const [openCategory, setOpenCategory] =
    useState(null);

  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [stock, setStock] = useState("");
  const [minimum, setMinimum] =
    useState("");

  useEffect(() => {
    localStorage.setItem(
      "inventory",
      JSON.stringify(products)
    );
  }, [products]);

  const addProduct = () => {
    if (
      !category ||
      !size ||
      !stock ||
      !minimum
    ) {
      return;
    }

    const updated = [...products];

    const found = updated.find(
      (p) => p.category === category
    );

    if (found) {
      found.sizes.push({
        size: size,
        stock: Number(stock),
        minimum: Number(minimum),
      });
    }

    setProducts(updated);

    setCategory("");
    setSize("");
    setStock("");
    setMinimum("");
  };

  const stockIn = (
    catIndex,
    sizeIndex
  ) => {
    const updated = [...products];

    updated[catIndex].sizes[
      sizeIndex
    ].stock += 1;

    setProducts(updated);
  };

  const stockOut = (
    catIndex,
    sizeIndex
  ) => {
    const updated = [...products];

    updated[catIndex].sizes[
      sizeIndex
    ].stock -= 1;

    if (
      updated[catIndex].sizes[
        sizeIndex
      ].stock < 0
    ) {
      updated[catIndex].sizes[
        sizeIndex
      ].stock = 0;
    }

    setProducts(updated);
  };

  const deleteItem = (
    catIndex,
    sizeIndex
  ) => {
    const updated = [...products];

    updated[catIndex].sizes.splice(
      sizeIndex,
      1
    );

    setProducts(updated);
  };

  return (
    <div
      style={{
        backgroundColor: "#f2f2f2",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "red",
          fontSize: "50px",
        }}
      >
        GLOBAL SLEEVE SOLUTIONS
      </h1>

      <h2
        style={{
          textAlign: "center",
          color: "#555",
        }}
      >
        Inventory Management Software
      </h2>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          marginTop: "30px",
          boxShadow:
            "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Add Product</h2>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            style={{
              padding: "12px",
            }}
          >
            <option value="">
              Select Category
            </option>

            {products.map(
              (product, index) => (
                <option
                  key={index}
                  value={
                    product.category
                  }
                >
                  {product.category}
                </option>
              )
            )}
          </select>

          <input
            type="text"
            placeholder="Size"
            value={size}
            onChange={(e) =>
              setSize(e.target.value)
            }
            style={{
              padding: "12px",
            }}
          />

          <input
            type="number"
            placeholder="Opening Stock"
            value={stock}
            onChange={(e) =>
              setStock(e.target.value)
            }
            style={{
              padding: "12px",
            }}
          />

          <input
            type="number"
            placeholder="Minimum Alert"
            value={minimum}
            onChange={(e) =>
              setMinimum(e.target.value)
            }
            style={{
              padding: "12px",
            }}
          />

          <button
            onClick={addProduct}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding:
                "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Add Item
          </button>
        </div>
      </div>

      <div style={{ marginTop: "30px" }}>
        {products.map(
          (product, catIndex) => (
            <div
              key={catIndex}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "15px",
                marginBottom: "20px",
                boxShadow:
                  "0 0 10px rgba(0,0,0,0.1)",
              }}
            >
              <div
                onClick={() =>
                  setOpenCategory(
                    openCategory ===
                      catIndex
                      ? null
                      : catIndex
                  )
                }
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems:
                    "center",
                  cursor: "pointer",
                }}
              >
                <h2
                  style={{
                    color: "red",
                  }}
                >
                  {product.category}
                </h2>

                <h2>
                  {openCategory ===
                  catIndex
                    ? "▲"
                    : "▼"}
                </h2>
              </div>

              {openCategory ===
                catIndex && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit,minmax(300px,1fr))",
                    gap: "20px",
                    marginTop: "20px",
                  }}
                >
                  {product.sizes.map(
                    (
                      item,
                      sizeIndex
                    ) => (
                      <div
                        key={
                          sizeIndex
                        }
                        style={{
                          background:
                            item.stock <=
                            item.minimum
                              ? "#ffe5e5"
                              : "#f8f8f8",

                          border:
                            item.stock <=
                            item.minimum
                              ? "2px solid red"
                              : "1px solid #ddd",

                          padding:
                            "20px",

                          borderRadius:
                            "15px",
                        }}
                      >
                        <h3>
                          {item.size}
                        </h3>

                        <p>
                          Stock:
                          <strong>
                            {" "}
                            {
                              item.stock
                            }
                          </strong>
                        </p>

                        <p>
                          Minimum
                          Alert:
                          <strong>
                            {" "}
                            {
                              item.minimum
                            }
                          </strong>
                        </p>

                        {item.stock <=
                          item.minimum && (
                          <p
                            style={{
                              color:
                                "red",
                              fontWeight:
                                "bold",
                            }}
                          >
                            LOW STOCK
                            ALERT
                          </p>
                        )}

                        <div
                          style={{
                            display:
                              "flex",
                            gap: "10px",
                            marginTop:
                              "15px",
                            flexWrap:
                              "wrap",
                          }}
                        >
                          <button
                            onClick={() =>
                              stockIn(
                                catIndex,
                                sizeIndex
                              )
                            }
                            style={{
                              background:
                                "green",
                              color:
                                "white",
                              border:
                                "none",
                              padding:
                                "10px 15px",
                              borderRadius:
                                "8px",
                            }}
                          >
                            Stock In
                          </button>

                          <button
                            onClick={() =>
                              stockOut(
                                catIndex,
                                sizeIndex
                              )
                            }
                            style={{
                              background:
                                "orange",
                              color:
                                "white",
                              border:
                                "none",
                              padding:
                                "10px 15px",
                              borderRadius:
                                "8px",
                            }}
                          >
                            Stock Out
                          </button>

                          <button
                            onClick={() =>
                              deleteItem(
                                catIndex,
                                sizeIndex
                              )
                            }
                            style={{
                              background:
                                "red",
                              color:
                                "white",
                              border:
                                "none",
                              padding:
                                "10px 15px",
                              borderRadius:
                                "8px",
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}