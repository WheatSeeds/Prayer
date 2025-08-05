import "react-native-gesture-handler";

import { enableScreens } from "react-native-screens";
import { Provider } from "react-redux";

import { AppNavigator } from "./src/app/app-navigator";
import { store } from "./src/app/store.ts";

enableScreens();
function App() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}

export default App;
