import { View } from "react-native";
import DespesaSaida from "../components/despesa/DespesaSaida";

const despesasExemplo = [
  { id: 1, valor: 50.0 },
  { id: 2, valor: 120.5 },
  { id: 3, valor: 30.0 },
  { id: 4, valor: 85.75 },
];

export default function DespesasRecentes() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <DespesaSaida despesas={despesasExemplo} />
    </View>
  );
}
