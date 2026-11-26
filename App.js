import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const App = () => {
  const [result, setResult] = useState(null);
  const [isRolling, setIsRolling] = useState(false);

  const options = [
    { id: 1, text: 'Ты натурал 🏳️‍🌈❌', type: 'straight' },
    { id: 2, text: 'Ты гей 🏳️‍🌈✅', type: 'gay' },
  ];

  const getRandomResult = () => {
    setIsRolling(true);
    // Анимация случайных результатов
    let counter = 0;
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * options.length);
      setResult(options[randomIndex]);
      counter++;
      if (counter >= 10) {
        // 10 быстрых смен перед финальным
        clearInterval(interval);
        const finalIndex = Math.floor(Math.random() * options.length);
        setResult(options[finalIndex]);
        setIsRolling(false);
      }
    }, 100);
  };

  return (
    <ImageBackground
      source={require('./assets/images/bigboy.jpg')} // СЮДА ВСТАВЬ СВОЮ КАРТИНКУ
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>КТО ТЫ?</Text>

        <View style={styles.card}>
          {result ? (
            <Text
              style={[
                styles.resultText,
                result.type === 'gay' ? styles.gayText : styles.straightText,
              ]}
            >
              {result.text}
            </Text>
          ) : (
            <Text style={styles.placeholderText}>
              Нажми «СТАРТ», чтобы узнать ⬇️
            </Text>
          )}

          <TouchableOpacity
            style={[styles.button, isRolling && styles.buttonDisabled]}
            onPress={getRandomResult}
            disabled={isRolling}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>
              {isRolling ? '🌀 ДУМАЮ...' : '🚀 СТАРТ'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>Судьба решит за тебя</Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    width: width,
    height: height,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // затемнение для читаемости текста
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
    marginBottom: 40,
    letterSpacing: 4,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 30,
    padding: 30,
    width: width * 0.85,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  resultText: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  gayText: {
    color: '#ff4d6d',
    textShadowColor: '#ffb3c1',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  straightText: {
    color: '#4d9eff',
    textShadowColor: '#b3d4ff',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  placeholderText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: '#ff6b6b',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: '#aaa',
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  footer: {
    marginTop: 40,
    color: '#fff',
    fontSize: 14,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    opacity: 0.9,
  },
});

export default App;