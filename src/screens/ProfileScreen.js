import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = ({ navigation }) => {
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

  const handleChangeCharacter = async () => {
    await AsyncStorage.removeItem('selectedCharacter');
    navigation.navigate('Selecao');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seu Personagem</Text>
      {selectedCharacter ? (
        <View>
          <Text style={styles.characterName}>{selectedCharacter}</Text>
          <Button title="Mudar Personagem" onPress={handleChangeCharacter} />
        </View>
      ) : (
        <Text style={styles.noCharacterText}>Nenhum personagem selecionado.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#000',
  },
  title: {
    fontSize: 24,
    color: '#FFE81F',
    marginBottom: 20,
  },
  characterName: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 20,
  },
  noCharacterText: {
    color: '#fff',
  },
});

export default ProfileScreen;