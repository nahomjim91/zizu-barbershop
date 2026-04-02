'use client';
import { ThemeProvider } from "@/contexts/ThemeContext";
import PageClient from "@/components/HomePage/PageClient";

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <PageClient />
    </ThemeProvider>
  );
}

export default App;
