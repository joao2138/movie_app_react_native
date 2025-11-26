import DrawerHeader from "@/src/components/DrawerHeader/DrawerHeader";
import { UserProvider } from "@/src/contexts/userContext";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { View } from "react-native";
import Favorites from "./favorites";
import Home from "./home";

const Drawer = createDrawerNavigator();

export default function Layout() {
  return (
    <View style={{ flex: 1, backgroundColor: "blue" }}>
      <UserProvider>
        <Drawer.Navigator
          screenOptions={{
            drawerItemStyle: { marginTop: 5 },
            headerStyle: { height: 63 },
            drawerActiveTintColor: "#ffffffff",
            drawerInactiveTintColor: "#555",
            drawerActiveBackgroundColor: "#0c6dffd7",
            drawerInactiveBackgroundColor: "#d7d7d720",
          }}
        >
          <Drawer.Screen
            name="home"
            component={Home}
            options={{
              drawerLabel: "Home",
              title: "",
              headerRight: () => <DrawerHeader />,
            }}
          />

          <Drawer.Screen
            name="favorites"
            component={Favorites}
            options={{
              drawerLabel: "Favoritos",
              title: "Favoritos",
              headerRight: () => <DrawerHeader />,
            }}
          />
        </Drawer.Navigator>
      </UserProvider>
    </View>
  );
}
