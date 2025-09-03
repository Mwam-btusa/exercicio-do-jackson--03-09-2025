import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState('');

  const loadSelectedCharacter = async () => {
    try {
      const storedCharacter = await AsyncStorage.getItem('selectedCharacter');
      if (storedCharacter !== null) {
        setSelectedCharacter(storedCharacter);
      }
    } catch (e) {
      console.error('Erro ao carregar personagem:', e);
    }
  };

  useEffect(() => {
    loadSelectedCharacter();
  }, []);

  const searchCharacters = async (query) => {
    if (query.length < 2) {
      setCharacters([]);
      return;
    }
    setIsLoading(true);
    try {
      const url = `https://swapi.dev/api/people/?search=${query}`;
      const response = await fetch(url);
      const data = await response.json();
      setCharacters(data.results);
    } catch (error) {
      console.error("Erro ao buscar personagens:", error);
      setCharacters([]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.resultItem}>
      <Text style={styles.resultText}>Nome: {item.name}</Text>
      <Text style={styles.resultText}>Altura: {item.height} cm</Text>
      <Text style={styles.resultText}>Massa: {item.mass} kg</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {selectedCharacter ? (
        <Text style={styles.welcomeText}>Bem-vindo, {selectedCharacter}!</Text>
      ) : null}
      
      <TextInput
        style={styles.input}
        placeholder="Busque por um personagem..."
        placeholderTextColor="#999"
        value={searchQuery}
        onChangeText={text => {
          setSearchQuery(text);
          searchCharacters(text);
        }}
      />
      {isLoading ? (
        <ActivityIndicator size="large" color="#FFE81F" />
      ) : (
        <FlatList
          data={characters}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ flexGrow: 1 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#000',
  },
  welcomeText: {
    fontSize: 18,
    color: '#FFE81F',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 40,
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  resultItem: {
    padding: 15,
    backgroundColor: '#333',
    marginBottom: 10,
    borderRadius: 5,
  },
  resultText: {
    color: '#fff',
  },
});

export default SearchScreen;