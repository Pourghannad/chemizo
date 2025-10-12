import { PrimeReactProvider } from "primereact/api";
import Main from "./Main";

function Container() {
  return (
    <PrimeReactProvider value={{ unstyled: true }}>
      <Main />
    </PrimeReactProvider>
  );
}

export default Container;
