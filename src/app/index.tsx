import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {
  const [nameInput, setNameInput] = useState('');
  const [petName, setPetName] = useState<string | null>(null);
  const [food, setFood] = useState(0);
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [visits, setVisits] = useState(1);

  useEffect(() => {
    const loadPetData = async () => {
      try {
        const savedName = await AsyncStorage.getItem('pet_name');
        if (savedName !== null) {
          setPetName(savedName);
        }

        const savedFood = await AsyncStorage.getItem('pet_food');
        if (savedFood !== null) {
          setFood(Number(savedFood));
        }

        const savedColor = await AsyncStorage.getItem('pet_color');
        if (savedColor !== null) {
          setBgColor(savedColor);
        }

        const savedVisits = await AsyncStorage.getItem('visits');
        const currentVisits = savedVisits !== null ? Number(savedVisits) + 1 : 1;
        setVisits(currentVisits);
        await AsyncStorage.setItem('visits', String(currentVisits));
      } catch (error) {
        console.log('Помилка завантаження даних:', error);
      }
    };

    loadPetData();
  }, []);

  const handleSaveName = async () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    setPetName(trimmed);
    setNameInput('');
    await AsyncStorage.setItem('pet_name', trimmed);
  };

  const handleClearName = async () => {
    setPetName(null);
    await AsyncStorage.removeItem('pet_name');
  };

  const handleFeed = async () => {
    if (food >= 10) return;
    const nextFood = food + 1;
    setFood(nextFood);
    await AsyncStorage.setItem('pet_food', String(nextFood));
  };

  const handleResetFood = async () => {
    setFood(0);
    await AsyncStorage.removeItem('pet_food');
  };

  const getCatStatus = () => {
    if (food === 10) return { emoji: '🙀', label: 'Я наївся! 🙀' };
    if (food >= 6) return { emoji: '😻', label: 'щасливий' };
    if (food >= 3) return { emoji: '😺', label: 'задоволений' };
    return { emoji: '😿', label: 'голодний' };
  };

  const handleChangeColor = async (color: string) => {
    setBgColor(color);
    await AsyncStorage.setItem('pet_color', color);
  };

  const handleResetAll = async () => {
    setPetName(null);
    setNameInput('');
    setFood(0);
    setBgColor('#FFFFFF');
    await AsyncStorage.multiRemove(['pet_name', 'pet_food', 'pet_color']);
  };

  const catStatus = getCatStatus();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.visitsText}>
          Ти навідуєш {petName ? petName : 'котика'} вже {visits}-й раз
        </Text>

        <View style={styles.card}>
          <Text style={styles.title}>
            {petName
              ? `Мого улюбленця звати ${petName}`
              : 'У мене ще немає імені 😿'}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Введи ім'я кота..."
            value={nameInput}
            onChangeText={setNameInput}
          />

          <View style={styles.row}>
            <TouchableOpacity style={styles.btnPrimary} onPress={handleSaveName}>
              <Text style={styles.btnText}>Дати ім'я</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnSecondary} onPress={handleClearName}>
              <Text style={styles.btnText}>Витерти гумкою</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.catEmoji}>{catStatus.emoji}</Text>
          <Text style={styles.statusText}>Кіт зараз: {catStatus.label}</Text>
          <Text style={styles.foodCounter}>Ситість: {food}</Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.btnFeed, food >= 10 && styles.btnDisabled]}
              onPress={handleFeed}
              disabled={food >= 10}
            >
              <Text style={styles.btnText}>🍖 Погодувати</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnSecondary} onPress={handleResetFood}>
              <Text style={styles.btnText}>Почати з нуля</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Колір будиночка</Text>
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.colorBtn, { backgroundColor: '#FFF59D' }]}
              onPress={() => handleChangeColor('#FFF59D')}
            >
              <Text style={styles.colorBtnText}>Жовтий</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.colorBtn, { backgroundColor: '#B3E5FC' }]}
              onPress={() => handleChangeColor('#B3E5FC')}
            >
              <Text style={styles.colorBtnText}>Блакитний</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.colorBtn, { backgroundColor: '#F8BBD0' }]}
              onPress={() => handleChangeColor('#F8BBD0')}
            >
              <Text style={styles.colorBtnText}>Рожевий</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.btnDanger} onPress={handleResetAll}>
          <Text style={styles.btnText}>Скинути все</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  visitsText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#444',
    marginBottom: 14,
  },
  card: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    color: '#222',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#222',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#CCC',
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  catEmoji: {
    fontSize: 64,
    marginBottom: 4,
  },
  statusText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 6,
  },
  foodCounter: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 14,
  },
  btnPrimary: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  btnFeed: {
    backgroundColor: '#FF9800',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  btnDisabled: {
    backgroundColor: '#BDBDBD',
  },
  btnSecondary: {
    backgroundColor: '#78909C',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  btnDanger: {
    backgroundColor: '#E53935',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 4,
    marginBottom: 20,
  },
  btnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  colorBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#999',
  },
  colorBtnText: {
    color: '#222',
    fontWeight: '600',
  },
});