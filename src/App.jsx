
import React, { useEffect, useState } from "react";

const API_URLS = {
  employees: "https://employee-api.bsslive.in/api/employees",
  products: "https://employee-api.bsslive.in/api/products",
  categories: "https://employee-api.bsslive.in/api/categories",
};

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [employeeRes, productRes, categoryRes] =
        await Promise.all([
          fetch(API_URLS.employees),
          fetch(API_URLS.products),
          fetch(API_URLS.categories),
        ]);

      if (!employeeRes.ok || !productRes.ok || !categoryRes.ok) {
        throw new Error("Unable to fetch API data");
      }

      const [employeeData, productData, categoryData] =
        await Promise.all([
          employeeRes.json(),
          productRes.json(),
          categoryRes.json(),
        ]);

      setEmployees(employeeData.data || []);
      setProducts(productData.data || []);
      setCategories(categoryData.data || []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <h3>Loading Dashboard...</h3>
        <p>Fetching data from live APIs</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <h2>Something went wrong!</h2>
        <p>{error}</p>
        <button onClick={fetchData}>Try Again</button>
      </div>
    );
  }

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, Helvetica, sans-serif;
          background: #f4f7fb;
          color: #1e293b;
        }

        .dashboard {
          max-width: 1450px;
          margin: auto;
          padding: 30px;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 30px;
        }

        .header h1 {
          font-size: 28px;
          color: #172554;
          margin-bottom: 7px;
        }

        .header p {
          color: #64748b;
          font-size: 14px;
        }

        .refresh-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 8px;
          font-size: 14px;
          cursor: pointer;
        }

        .refresh-btn:hover {
          background: #1d4ed8;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 35px;
        }

        .stat-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 3px 12px rgba(0,0,0,0.03);
        }

        .stat-card p {
          color: #64748b;
          font-size: 14px;
          margin-bottom: 12px;
        }

        .stat-card h2 {
          font-size: 30px;
          color: #1e293b;
        }

        .stat-icon {
          font-size: 26px;
          margin-bottom: 12px;
        }

        .section {
          background: white;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 30px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 3px 12px rgba(0,0,0,0.03);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 22px;
        }

        .section-header h2 {
          font-size: 21px;
          color: #172554;
        }

        .count {
          background: #eff6ff;
          color: #2563eb;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: bold;
        }

        .table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          min-width: 650px;
        }

        th {
          background: #f8fafc;
          color: #64748b;
          text-align: left;
          padding: 15px;
          font-size: 13px;
          font-weight: 600;
          border-bottom: 1px solid #e2e8f0;
        }

        td {
          padding: 16px 15px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 14px;
          color: #334155;
        }

        tbody tr:hover {
          background: #f8fafc;
        }

        .employee-name {
          font-weight: bold;
          color: #1e293b;
        }

        .salary {
          color: #059669;
          font-weight: bold;
        }

        .status {
          background: #dcfce7;
          color: #15803d;
          padding: 6px 11px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: bold;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .product-card {
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 20px;
          transition: 0.2s;
        }

        .product-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.07);
        }

        .product-number {
          color: #2563eb;
          font-size: 12px;
          margin-bottom: 12px;
        }

        .product-card h3 {
          font-size: 17px;
          margin-bottom: 12px;
        }

        .product-price {
          color: #059669;
          font-size: 19px;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .product-category {
          display: inline-block;
          background: #f1f5f9;
          color: #475569;
          padding: 6px 10px;
          border-radius: 6px;
          font-size: 12px;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 15px;
        }

        .category-card {
          border: 1px solid #e2e8f0;
          padding: 20px;
          border-radius: 10px;
          text-align: center;
        }

        .category-icon {
          font-size: 28px;
          margin-bottom: 12px;
        }

        .category-card h3 {
          font-size: 15px;
          margin-bottom: 12px;
        }

        .footer {
          text-align: center;
          color: #94a3b8;
          padding: 20px;
          font-size: 13px;
        }

        .loading-screen, .error-screen {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 12px;
          text-align: center;
        }

        .loader {
          width: 42px;
          height: 42px;
          border: 4px solid #dbeafe;
          border-top-color: #2563eb;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .error-screen button {
          background: #2563eb;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 7px;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .category-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 600px) {
          .dashboard {
            padding: 15px;
          }

          .header h1 {
            font-size: 23px;
          }

          .stats {
            grid-template-columns: 1fr;
          }

          .product-grid {
            grid-template-columns: 1fr;
          }

          .category-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .section {
            padding: 16px;
          }
        }
      `}</style>

      <div className="dashboard">

        {/* HEADER */}
        <header className="header">
          <div>
            <h1>Employee Management Dashboard testing kaqr raha hu </h1>
            <p>Manage and view your live API data in one place.</p>
          </div>

          <button className="refresh-btn" onClick={fetchData}>
            ↻ Refresh Data
          </button>
        </header>

        {/* STATISTICS */}
        <div className="stats">
          <div className="stat-card">
            <div className="stat-icon">👨‍💼</div>
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <p>Total Products</p>
            <h2>{products.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📂</div>
            <p>Total Categories</p>
            <h2>{categories.length}</h2>
          </div>
        </div>

        {/* EMPLOYEES */}
        <section className="section">
          <div className="section-header">
            <h2>👨‍💼 Employee Details</h2>
            <span className="count">{employees.length} Employees</span>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee Name</th>
                  <th>Email Address</th>
                  <th>Department</th>
                  <th>Salary</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>#{employee.id}</td>
                    <td className="employee-name">{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td className="salary">
                      {formatCurrency(employee.salary)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="section">
          <div className="section-header">
            <h2>📦 Product Details</h2>
            <span className="count">{products.length} Products</span>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <p className="product-number">PRODUCT #{product.id}</p>

                <h3>{product.name}</h3>

                <p className="product-price">
                  {formatCurrency(product.price)}
                </p>

                <span className="product-category">
                  {product.category}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="section">
          <div className="section-header">
            <h2>📂 Category Details</h2>
            <span className="count">{categories.length} Categories</span>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <div className="category-card" key={category.id}>
                <div className="category-icon">🗂️</div>

                <h3>{category.name}</h3>

                <span className="status">
                  {category.status}
                </span>

                <p style={{ marginTop: 12, color: "#94a3b8", fontSize: 12 }}>
                  ID: {category.id}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          Employee Dashboard | Powered by Live REST APIs
        </footer>

      </div>
    </>
  );
};

export default App;
