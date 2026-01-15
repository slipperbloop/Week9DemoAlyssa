import React, { useState, useEffect } from "react";
import {
    FlatList,
    StatusBar,
    Text,
    TextInput,
    View,
    Image,
} from "react-native";

let originalData = [];

const App = () => {
    const [mydata, setMydata] = useState([]);

    const myurl = "https://onlinecardappwebservice-obv8.onrender.com/ALLCARDS";

    useEffect(() => {
        fetch(myurl)
            .then((response) => response.json())
            .then((myJson) => {
                setMydata(myJson);
                originalData = myJson;
            })
            .catch((error) => console.error(error));
    }, []);

    const FilterData = (text) => {
        const keyword = text.trim().toLowerCase();

        if (keyword !== "") {
            const myFilteredData = originalData.filter((item) =>
                item.card_name?.toLowerCase().includes(keyword)
            );
            setMydata(myFilteredData);
        } else {
            setMydata(originalData);
        }
    };

    const renderItem = ({ item }) => {
        return (
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderWidth: 1,
                    borderColor: "#ddd",
                    borderRadius: 8,
                    padding: 12,
                    marginBottom: 10,
                    backgroundColor: "#fff",
                }}
            >
                <Text
                    style={{
                        fontSize: 16,
                        fontWeight: "600",
                        flex: 1,
                        marginRight: 12,
                    }}
                >
                    {item.card_name}
                </Text>

                <Image
                    source={{ uri: item.card_pic }}
                    style={{ width: 90, height: 120, borderRadius: 6 }}
                    resizeMode="contain"
                />
            </View>
        );
    };

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: "#fff",
                paddingTop: 50,
                paddingHorizontal: 12,
            }}
        >
            <StatusBar />
            <Text style={{ marginBottom: 6 }}>Search:</Text>

            <TextInput
                placeholder="Type card name..."
                onChangeText={FilterData}
                style={{
                    backgroundColor: "#fff",
                    borderWidth: 1,
                    borderColor: "#ccc",
                    borderRadius: 8,
                    padding: 10,
                    marginBottom: 12,
                }}
            />

            <FlatList
                data={mydata}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
            />
        </View>
    );
};

export default App;

