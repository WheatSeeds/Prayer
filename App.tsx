import "react-native-gesture-handler";

import { AppNavigator } from "@app/app-navigator.tsx";
import { store } from "@app/store.ts";
import { enableScreens } from "react-native-screens";
import { Provider } from "react-redux";

enableScreens();
function App() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}

export default App;
