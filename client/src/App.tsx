import { use } from "react";

// Initiate the promise outside the render cycle so it doesn't re-run every render
const dataPromise = fetch("http://localhost:3000").then((res) => res.text());

function App() {
	// use() unwraps the promise directly inside the Client Component
	const data = use(dataPromise);

	return <>{data}</>;
}

export default App;
