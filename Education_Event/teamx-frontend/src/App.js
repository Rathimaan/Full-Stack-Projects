import React from 'react';
import AppRouter from './AppRouter';

console.log("REACT_APP_API_URL:", process.env.REACT_APP_API_URL);

function App() {
  return <AppRouter />;
}

export default App;
