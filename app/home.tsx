import { SafeAreaView } from "react-native-safe-area-context"
import { View, Image, FlatList } from "react-native"
import { Text, Card } from "react-native-paper"
import foodJSON from '../data.json'
import { useState, useEffect } from "react"
import { Item } from "react-native-paper/lib/typescript/components/Drawer/Drawer"
import { Link } from "expo-router"
import Detail from "./detail"

export default function About () {

    const [fooData, setFoodData] = useState<any>([]);

    useEffect ( () => {
        try {
            setFoodData(foodJSON.foods);
        } catch(error) {
            console.error('error loading food data:', error);
        }
    }, []);

    const renderFood = ({ item } : {item: any}) => (
 <View style={{flex: 1, margin: 8}}>
    <Link href={{ 
        pathname: "/detail",
        params: {id: item.id, }
        }} 
        asChild
        >
                <Card style={{
                    height: 220,
                    backgroundColor: 'white'
                }}
                >
                 <View>
                    <Image
                    source={{uri:item.image}}
                    style={{
                        width: '100%',
                        height: 120,
                        resizeMode: 'cover',
                        borderRadius: 8
                    }}
                    />    
                </View>   
                <Card.Content style={{ paddingTop: 8}}>
                    <Text
                    variant='bodyLarge'
                    style={{
                        textAlign: 'center',
                        fontWeight: 'bold',
                        marginBottom:4,
                    }}
                    >
                        {item.name}
                    </Text>
                    <Text
                    variant='bodySmall'
                    style={{
                        textAlign: 'center',
                        color: '#666'
                    }}
                    >
                        {item.region}
                    </Text>
                </Card.Content>
                </Card>
    </Link>
            </View>
    );
    return (
        <SafeAreaView>
            <View style={{padding: 4}}>
                <Text variant="headlineMedium" style={{textAlign:
                    'center', marginBottom: 16, fontWeight: 'bold'}}>
                    Makanan khas Indonesia
                </Text>
            </View>
          <FlatList
          data={fooData}
          renderItem={renderFood}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={{
            padding: 10,
          }}
          showsVerticalScrollIndicator={true}
          >

          </FlatList>
        </SafeAreaView>
    )
}