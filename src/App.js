import "./App.css";
import Header from "./components/Header";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Hero from "./components/Hero";
import BackgroundLayers from "./components/BackgroundLayers";

function App() {
  const theme = createTheme({
    typography: {
      main: ["axiforma"],
    },
  });
  return (
    <ThemeProvider theme={theme}>
      {" "}
      <BackgroundLayers />
      <div className="App">
        <Header />
        <Hero />
      </div>
    </ThemeProvider>
  );
}

export default App;
