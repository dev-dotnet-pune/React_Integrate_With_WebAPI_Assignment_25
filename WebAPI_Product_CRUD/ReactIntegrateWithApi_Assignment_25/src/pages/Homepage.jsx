import React from "react";
import BookList from "../components/BookList";

export default function Homepage() {
  return (
    <div className="container">
      <div className="header">
        <h1>Products</h1>
        <span>Fetched from .NET API</span>
      </div>

      <BookList />
    </div>
  );
}
