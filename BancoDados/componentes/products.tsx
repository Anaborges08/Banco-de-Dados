import { Pressable, Text, PressableProps, TouchableOpacity } from "react-native";
import {  MaterialIcons } from "@expo/vector-icons";

 type Props = PressableProps & {
    data:{
        name: String
        quantity: Number
    }

    onDelete: () => void
    onOpen: () => void
    
}

export function Products({ data, onDelete, onOpen, ...rest}: Props){
    return <Pressable 
    style={{
        backgroundColor: "#fff", 
        padding: 24, 
        borderRadius: 5, 
        gap: 12, 
        flexDirection: "row"
    }}
        {...rest}>

        <Text style={{flex: 1}}> 
            (data.quantity) - (data.name)
        </Text>

    <TouchableOpacity onPress={onDelete}>
        <MaterialIcons name="delete" size={24} color={"#b51c1c"}/>
    </TouchableOpacity>

     <TouchableOpacity onPress={onOpen}>
        <MaterialIcons name="visibility" size={24} color={"#1c5cb5"}/>
    </TouchableOpacity>
        
        

    </Pressable>
}