import { Image } from 'expo-image';
import { StyleSheet, View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Image
          source={{
            uri: 'https://thehowler.org/wp-content/uploads/2018/01/roll-safe-meme-1.jpg',
          }}
          style={styles.profileImage}
        />

        <View style={styles.profileInfo}>
          <Text style={styles.name}>Welcome Zefanya 👋</Text>
          <Text style={styles.subtitle}>XI RPL 5</Text>

          <View style={styles.badgeRow}>
            <View style={[styles.badge, { backgroundColor: '#89CFF0' }]}>
              <Text style={styles.badgeText}>Ngetik</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: '#90EE90' }]}>
              <Text style={styles.badgeText}>Workout</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Baru baru ini menonton</Text>

        <View style={styles.animeList}>
          <View style={styles.animeCard}>
            <Image
              source={{
                uri: 'https://i.pinimg.com/736x/73/96/62/73966273ab56ad0cf849fc45ae4b21d3.jpg',
              }}
              style={styles.animeImage}
            />
            <View style={styles.animeInfo}>
              <Text style={styles.name}>Kaoru Hana wa Rin to Saku</Text>
              <Text style={styles.subtitle}>Episode 10</Text>
            </View>
          </View>
           <View style={styles.animeCard}>
            <Image
              source={{
                uri: 'https://i.pinimg.com/736x/83/b3/1d/83b31d1690f6b4afafa3c4cabb77edd7.jpg',
              }}
              style={styles.animeImage}
            />
            <View style={styles.animeInfo}>
              <Text style={styles.name}>Dandadan</Text>
              <Text style={styles.subtitle}>Episode 10</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F9FF',
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },

  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },

  profileInfo: {
    flex: 1,
  },

  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },

  badge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },

  subtitle: {
    fontSize: 14,
    color: '#777',
    marginBottom: 8,
  },

  content: {
    flex: 1,
    paddingTop: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },

  animeList: {
    width: '100%',
    gap: 10,
  },

  animeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
    width: '100%',
    marginBottom: 12,
  },

  animeImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },

  animeInfo: {
    flex: 1,
  },
});
