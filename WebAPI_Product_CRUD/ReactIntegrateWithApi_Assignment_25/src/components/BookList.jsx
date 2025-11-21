import React, { useEffect, useReducer } from "react";
import axios from "axios";
import Spinner from "./Spinner";
import ErrorAlert from "./ErrorAlert";

// Initial UI state
const initialState = {
  loading: false,
  error: null,
  products: []
};

// Reducer to manage loading/error/success states
function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, products: action.payload, error: null };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export default function BookList() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const API_URL = "http://localhost:5115/api/Products";

  useEffect(() => {
    let cancel = false;

    async function fetchProducts() {
      dispatch({ type: "FETCH_START" });

      try {
        const response = await axios.get(API_URL);

        if (cancel) return;

        dispatch({
          type: "FETCH_SUCCESS",
          payload: response.data
        });
      } catch (err) {
        if (cancel) return;

        dispatch({
          type: "FETCH_ERROR",
          payload: "Failed to fetch data"
        });
      }
    }

    fetchProducts();

    return () => {
      cancel = true;
    };
  }, []);

  return (
    <div>
      <ErrorAlert 
        message={state.error} 
        onClose={() => dispatch({ type: "FETCH_ERROR", payload: null })} 
      />

      {state.loading ? (
        <Spinner />
      ) : (
        <div className="grid">
          {state.products.map((p) => (
            <div className="card" key={p.id}>
              <h3>{p.name}</h3>
              <p>{p.description}</p>

              <div className="meta">
                <span>₹{p.price}</span>
                <span>Qty: {p.quantity}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
