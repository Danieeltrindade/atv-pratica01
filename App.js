import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DespesasRecentes from "./screens/DespesasRecentes";
import GerenciarDespesa from "./screens/GerenciarDespesa";
import TodasDespesas from "./screens/TodasDespesas";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="DespesasRecentes">
        <Stack.Screen
          name="DespesasRecentes"
          component={DespesasRecentes}
          options={{ title: "Despesas Recentes" }}
        />
        <Stack.Screen
          name="GerenciarDespesa"
          component={GerenciarDespesa}
          options={{ title: "Gerenciar Despesa" }}
        />
        <Stack.Screen
          name="TodasDespesas"
          component={TodasDespesas}
          options={{ title: "Todas as Despesas" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
