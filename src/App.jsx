import { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&gsrlimit=10&generator=search&origin=*&prop=extracts&exintro&explaintext&exsentences=1&exlimit=max&gsrsearch=${query}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      console.log("Struktur data:", data);
      if (data.query && data.query.pages) {
        setResults(Object.values(data.query.pages));
      } else {
        setResults([]);
      }
    } catch (error) {
      console.log("Error fetching Wikipedia data:", error);
    }
  };

  return (
    <div id="container">
      <h2>Wikipedia Viewer</h2>
      <a href="https://en.wikipedia.org/wiki/Special:Random" target="_blank">
        Click Here To Get Random Article
      </a>
      <p>Or</p>
      <form onSubmit={handleSearch}>
        <input type="text" placeholder="Type something..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <button type="submit">Search</button>
      </form>
      <div className="results-list">
        {results.map((page) => (
          <a key={page.pageid} href={`https://en.wikipedia.org/?curid=${page.pageid}`} target="_blank" rel="noreferrer" className="result-item">
            <h3 className="title">{page.title}</h3>
            <p className="description">{page.extract}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export default App;
