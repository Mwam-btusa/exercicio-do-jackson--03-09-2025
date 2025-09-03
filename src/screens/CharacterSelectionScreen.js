import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const characters = [
  { name: 'Luke Skywalker', id: '1' },
  { name: 'Darth Vader', id: '4' },
  { name: 'Yoda', id: '20' },
  { name: 'Obi-Wan Kenobi', id: '10' },
  { name: 'Leia Organa', id: '5' },
];

const CharacterSelectionScreen = ({ navigation }) => {
  const saveCharacter = async (characterName) => {
    try {
      await AsyncStorage.setItem('selectedCharacter', characterName);
      alert(`${characterName} selecionado!`);
      navigation.reset({
        index: 0,
        routes: [{ name: 'Pesquisa' }],
      });
    } catch (e) {
      console.error('Erro ao salvar personagem:', e);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => saveCharacter(item.name)}>
      <Text style={styles.itemText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecione seu Personagem</Text>
      <FlatList
        data={characters}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#000',
  },
  title: {
    fontSize: 24,
    color: '#FFE81F',
    marginBottom: 20,
    textAlign: 'center',
  },
  item: {
    padding: 15,
    backgroundColor: '#333',
    marginBottom: 10,
    borderRadius: 5,
  },
  itemText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default CharacterSelectionScreen;