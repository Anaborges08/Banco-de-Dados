import { View, Text } from "react-native";
import { useLocalSearchParams} from 'expo-router';
import { useState, useEffect, use } from "react";

import { useProductDatabase } from "../../database/useProductDatabase";

export default function Details() {
    const [data, setData] = useState({
        name: '',
        quantity: 0,

    })
    const productDatabase = useProductDatabase();
    const params = useLocalSearchParams<{id: string}>();

    useEffect(() => {
        if (params.id){
            productDatabase.show(Number(params.id)).then(response => {
                if(response){
                    setData({
                        name: response.nome,
                        quantity: response.quantity,
                    })

                }
            } ) 
        }
    }, [params.id]) 

    return(
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}> 

            <Text style={{fontSize: 24, fontWeight: 'bold'}}>ID: {params.id}</Text>

            <Text style={{fontSize: 24, fontWeight: 'bold'}}>
                Quantidade: {data.quantity} 
            </Text>

            <Text style={{fontSize: 24, fontWeight: 'bold'}}>
                Nome: {data.name} 
            </Text>

        </View>
    )
}