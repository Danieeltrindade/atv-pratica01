import { Text } from "react-native";

export default function DespesaItem({ despesa }) {
  return <Text>Despesa: R$ {despesa.valor}</Text>;
}
