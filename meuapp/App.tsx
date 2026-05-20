import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

type TecnologiaProps = {
  nome: string;
  descricao: string;
};

// Componente
const Tecnologia = ({ nome, descricao }: TecnologiaProps) => {
  return (
    <View style={styles.card}>
      <Text style={styles.nome}>{nome}</Text>
      <Text>{descricao}</Text>
    </View>
  );
};

export default function App() {

  // Lista
  const tecnologias = [
    {
      id: 1,
      nome: 'React Native',
      descricao: 'Framework para apps mobile'
    },
    {
      id: 2,
      nome: 'JavaScript',
      descricao: 'Linguagem de programação'
    },
    {
      id: 3,
      nome: 'HTML',
      descricao: 'Estrutura de páginas web'
    },
    {
      id: 4,
      nome: 'CSS',
      descricao: 'Estilização de páginas'
    },
    {
      id: 5,
      nome: 'Node.js',
      descricao: 'JavaScript no backend'
    }
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>
        Lista de Tecnologias
      </Text>

      {/* map() */}
      {tecnologias.map((item) => (
        <Tecnologia
          key={item.id}
          nome={item.nome}
          descricao={item.descricao}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#ddd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});