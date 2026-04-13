import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

export default function App() {

  return (

    <ScrollView style={styles.container}>

      <View style={styles.item}>
        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR97lntP4eujHUpgZZ2yB2ImQOTmPXHIsGtDg&s' }} style={styles.imagem} />

        <Text style={styles.nome}>Homem Aranha</Text>
      </View>

      <View style={styles.item}>
        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy1BO-hrwaOghxXZ06FQ9X9H1ymfLwPX5qwA&s' }} style={styles.imagem} />

        <Text style={styles.nome}>Batman</Text>
      </View>

      <View style={styles.item}>
        <Image source={{ uri: 'https://preview.redd.it/civil-war-the-event-comic-that-made-iron-man-into-a-fascist-v0-xh8c0ctunxtc1.jpeg?auto=webp&s=64f8654bd72478ba0493e0fda86e34945a3e1ffa' }} style={styles.imagem} />

        <Text style={styles.nome}>Homem de Ferro</Text>
      </View>

      <View style={styles.item}>
        <Image source={{ uri: 'https://preview.redd.it/omni-man-invincible-comics-v0-6hapl2710erd1.jpg?width=640&crop=smart&auto=webp&s=047bda89dbc571276845666f326256278d294dce' }} style={styles.imagem} />

        <Text style={styles.nome}>Omni-Man</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#D3D3D3', 
  },
  item: {
    alignItems: 'center',
    marginTop: 20,
  },
  imagem: {
    width: 120,
    height: 120,
  },
  nome: {
    color: 'blue',
    fontSize: 16,
    marginTop: 5,
  },
});