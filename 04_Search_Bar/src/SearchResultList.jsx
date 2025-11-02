import React from "react";
import { SearchResult } from "./SearchResult";
import "./Searchresultlist.css";

export const SearchResultList = ({ results }) => {
  return (
    <div className="result-list">
      {results.map((result, id) => {
        return <SearchResult result={result} key={id} />;
      })}
    </div>
  );
};
