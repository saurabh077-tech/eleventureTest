import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  ActivityIndicator
} from 'react-native'
import React, { useEffect, useState } from 'react'

const Example = () => {
  const [data, setdata] = useState([])
  const [filterdata, setfilterdata] = useState([])
  const [loading, setloading] = useState(false)
  const [test, settest] = useState("")
  const [feverot, setfeverot] = useState([])

  const fetchdata = async () => {
    try {
      setloading(true)
      const res = await fetch("https://dummyjson.com/users")
      const data1 = await res.json()

      setdata(data1.users)
      setfilterdata(data1.users)

    } catch (error) {
      console.log(error)
    } finally {
      setloading(false)
    }
  }

  useEffect(() => {
    fetchdata()
  }, [])

  const hendalSearch = (text) => {
    settest(text)

    const filtered = data.filter(item =>
      item.firstName.toLowerCase().includes(text.toLowerCase())
    )

    setfilterdata(filtered)
  }

  const handleFavorite = (user) => {
    const exists = feverot.find(item => item.id === user.id)

    if (exists) {
      const updated = feverot.filter(item => item.id !== user.id)
      setfeverot(updated)
    } else {
      setfeverot([...feverot, user])
    }
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <View style={{ flex: 1, padding: 10, marginTop: 20 }}>

      <TextInput
        value={test}
        onChangeText={hendalSearch}
        placeholder="Search user..."
        style={{ borderWidth: 1, padding: 10, borderRadius: 8, marginBottom: 10 }}
      />

      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
        Favorite Users: {feverot.length}
      </Text>

      <FlatList
        data={filterdata}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {

          const isFavorite = feverot.find(f => f.id === item.id)

          return (
            <View style={styles.card}>

              <Image
                style={styles.image}
                source={{ uri: item.image }}
              />

              <Text style={styles.name}>
                {item.firstName + " " + item.maidenName + " " + item.lastName}
              </Text>

              <Text>{item.email}</Text>

              <Text
                style={{ color: isFavorite ? "red" : "blue", marginTop: 5 }}
                onPress={() => handleFavorite(item)}
              >
                {isFavorite ? "Remove Favorite" : "Add Favorite "}
              </Text>

            </View>
          )
        }}
      />
    </View>
  )
}

export default Example

const styles = StyleSheet.create({
  card: {
    height: 150,
    width: "100%",
    alignItems: "center",
    borderBottomWidth: 0.5,
    justifyContent: "center"
  },
  image: {
    height: 60,
    width: 60,
    resizeMode: "contain",
    borderRadius: 8,
    marginBottom: 5
  },
  name: {
    fontSize: 14,
    fontWeight: "600"
  }
})