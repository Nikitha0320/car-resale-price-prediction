import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    present_price: "",
    driven_kms: "",
    fuel_type: "Petrol",
    seller_type: "Dealer",
    transmission: "Manual",
    owner: "",
    car_age: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const predictPrice = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", {
        present_price: parseFloat(formData.present_price),
        driven_kms: parseInt(formData.driven_kms),
        fuel_type: formData.fuel_type,
        seller_type: formData.seller_type,
        transmission: formData.transmission,
        owner: parseInt(formData.owner),
        car_age: parseInt(formData.car_age)
    });

      setResult(response.data);
    } catch (error) {
      console.log(error);
      alert("Prediction failed. Check FastAPI backend.");
    }
  };

  const presentPrice = parseFloat(formData.present_price) || 0;
  const predictedPrice = result ? result.predicted_price_lakhs : 0;

  const pricePercent =
    presentPrice > 0 ? Math.min((predictedPrice / presentPrice) * 100, 100) : 0;

  return (
    <div className="page">
      <div className="container">
        <div className="left-card">
          <h1>Car Price Prediction</h1>
          <p className="subtitle">
            Predict used car selling price using Random Forest Regressor
          </p>

          <div className="form-grid">
            <div>
              <label>Present Price ₹ Lakhs</label>
              <input
                type="number"
                name="present_price"
                placeholder="5.59"
                value={formData.present_price}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Kms Driven</label>
              <input
                type="number"
                name="driven_kms"
                placeholder="27000"
                value={formData.driven_kms}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Fuel Type</label>
              <select name="fuel_type" value={formData.fuel_type} onChange={handleChange}>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>CNG</option>
              </select>
            </div>

            <div>
              <label>Seller Type</label>
              <select name="seller_type" value={formData.seller_type} onChange={handleChange}>
                <option>Dealer</option>
                <option>Individual</option>
              </select>
            </div>

            <div>
              <label>Transmission</label>
              <select name="transmission" value={formData.transmission} onChange={handleChange}>
                <option>Manual</option>
                <option>Automatic</option>
              </select>
            </div>

            <div>
              <label>Owner</label>
              <input
                type="number"
                name="owner"
                placeholder="0"
                value={formData.owner}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Car Age</label>
              <input
                type="number"
                name="car_age"
                placeholder="12"
                value={formData.car_age}
                onChange={handleChange}
              />
            </div>
          </div>

          <button onClick={predictPrice}>Predict Selling Price</button>
        </div>

        <div className="right-card">
          <h2>Prediction Result</h2>

          {result ? (
            <>
              <div className="price-box">
                <p>Estimated Selling Price</p>
                <h1>₹ {result.predicted_price_lakhs} Lakhs</h1>
              </div>

              <div className="visual-box">
                <p>Price comparison with present price</p>

                <div className="bar-label">
                  <span>Predicted Price</span>
                  <span>{pricePercent.toFixed(1)}%</span>
                </div>

                <div className="bar">
                  <div
                    className="bar-fill"
                    style={{ width: `${pricePercent}%` }}
                  ></div>
                </div>

                <div className="stats">
                  <div>
                    <h3>₹ {presentPrice}</h3>
                    <p>Present Price</p>
                  </div>

                  <div>
                    <h3>{formData.car_age || 0} yrs</h3>
                    <p>Car Age</p>
                  </div>

                  <div>
                    <h3>{formData.driven_kms || 0}</h3>
                    <p>Kms Driven</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="empty">
              <h3>No prediction yet</h3>
              <p>Enter car details and click predict.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;