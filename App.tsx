//Prova 1
// Isadora Azevedo Rezende e Maria Eduarda Carvalho Reis
// 24/04

import React, { useState } from 'react';
import {View,Text, TextInput,Button,Image,Alert,StyleSheet} from 'react-native';

export default function App() {
  const [tempo, setTempo] = useState('');
  const [banho, setBanho] = useState('');
  const [resultado, setResultado] = useState('');

  const analisar = () => {
    // Validação dos campos vazios
    if (!tempo.trim() || !banho.trim()) { 
      alert(
        'Erro! Preencha todos os campos.'
      );
      return;
    }

    // Conversão (suporte a vírgula)
    const qtdtempo = parseFloat(tempo.replace(',', '.')); //Convertendo string para número para conseguir fazer o cálculo
    const qtdbanho = parseFloat(banho.replace(',', '.'));

    // Validação numérica
    if (isNaN(qtdtempo) || isNaN(qtdbanho)) {
      alert(
        'Erro! Digite valores numéricos válidos.'
      );
      return;
    }

    // Cálculo de consumo mensal e pegada de carbono
    const consumo = (((5.5 * qtdtempo)/60) * qtdbanho * 30); //Cálculo do consumo mensal
    const emissao = consumo * 0.1; //Cálculo da emissão de carbono

    if (emissao > 5) { //Se a emissão for maior que 5kg, mosra uma pegada alta, se não, mostra pegada sustentável
      setResultado('Pegada Alta! Tente reduzir seu tempo de banho\n Seu consumo é de R$' + consumo * 0.7); //Conversão para reais e exibição na tela 
    } else { 
      setResultado('Pegada Sustentável! Você está dentro da meta consciente \n Seu consumo atual é de R$' + consumo * 0.7); //Conversão para reais e exibição na tela 
  }};
   

  return (
    <View style={styles.container}>

      {/* Logo */}
      <Image
        source={require('./assets/logo.jpg')} style={styles.logo} resizeMode="contain"
      />

      {/* Entrada tempo de um banho em minutos */}
      <TextInput
        style={styles.input}
        placeholder="Tempo de Banho (minutos)"
        keyboardType="numeric"
        value={tempo}
        onChangeText={setTempo}
      />

      {/* Entrada quantidade de banhos por dia */}
      <TextInput
        style={styles.input}
        placeholder="Banhos por Dia"
        keyboardType="numeric"
        value={banho}
        onChangeText={setBanho}
      />

      {/* Botão */}
      <View style={styles.button}>
        <Button title="Analisar Impacto Mensal" onPress={analisar} />
      </View>

      {/* Resultado */}
      {resultado !== '' && (
        <Text style={styles.resultado}>{resultado}</Text>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  logo: {
    width: 300,
    height: 300,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    width: '100%',
    marginBottom: 20,
  },
  resultado: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});