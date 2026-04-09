import { View } from "react-native";
import DespesaSumario from "./DespesaSumario";
import DespesaLista from "./DespesaLista";

export default function DespesaSaida({ despesas }) {
  return (
    <View>
      <DespesaSumario despesas={despesas} periodo="Resumo do Período" />
      <DespesaLista despesas={despesas} />
    </View>
  );
}
