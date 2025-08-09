import React from "react";
import { BrowserRouter } from "react-router-dom";
import { WalletProvider } from "./contexts/WalletContext";
import Routes from "./Routes";

function App() {
  return (
    <BrowserRouter>
      <WalletProvider>
        <Routes />
      </WalletProvider>
    </BrowserRouter>
  );
}

export default App;
