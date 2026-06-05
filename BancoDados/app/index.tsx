import { View, Button, Alert, FlatList } from 'react-native';
import Input from '../componentes/input';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';

import { useProductDatabase, ProductDatabase } from '../database/useProductDatabase';
import { Products } from '../componentes/products';

export default function app() {
    const [id, setId] = useState('');
    const [search, setSearch] = useState('');
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [products, setProducts] = useState<ProductDatabase[]>([]); 

    const productDatabase = useProductDatabase(); 

    async function create(){
        try{
            if (isNaN(Number(quantity))) { // Verifica se a quantidade é um número válido.
                return Alert.alert("Quantidade", 'A quantidade precisa ser um número!'); 
        }
            
        const response = await productDatabase.create({quantity: Number(quantity), nome: name});


        Alert.alert("Produto cadastrado com o ID: " + response.insertedRowId);
        } catch (error) {
        console.log(error); }
       
    }

    async function update(){
        try{
            if (isNaN(Number(quantity))) { // Verifica se a quantidade é um número válido.
                return Alert.alert("Quantidade", 'A quantidade precisa ser um número!'); 
        }
            
        const response = await productDatabase.update({
            id: Number(id),
            quantity: Number(quantity), 
            nome: name});


        Alert.alert("Produto atualizado!");
        } catch (error) {
            console.log(error); }
       
    }

    async function list(){ 
        try{
            const response = await productDatabase.searchByName(search)
            setProducts(response)

        } catch (error) {
            console.log(error); }
    }

    async function remove (id: number){
        try {
            await productDatabase.remove(id)
            await list()

        } catch (error) {
            console.log(error)
            
        }
    }

    function details(item: ProductDatabase){
        setId(String(item.id));
        setName(item.nome);
        setQuantity(String(item.quantity));
    }

    async function hadleSave(){
        if(id){
            update();
        } else{
            create();
        }

        setId('')
        setName('')
        setQuantity('')
        await list();
        
    }

    useEffect(() => {
        list()
    }, [search])

    return(

        <View style={{flex:1, justifyContent:'center', padding: 32, gap: 16, backgroundColor:"#3ceb10"}}>

            <Input placeholder="Nome" value={name} onChangeText={setName} />
            <Input placeholder="Quantidade" value={quantity} onChangeText={setQuantity} />
            
            <Button title="Salvar"  onPress={ hadleSave } />

             <Input placeholder="Pesquisar" onChangeText={setSearch} />

            <FlatList

               data = {products }
               keyExtractor={(item)=> String(item.id) }
               renderItem={({ item }) => (<Products 
                    data = {{name: item.nome, quantity: item.quantity}} 
                    onPress={() => details(item)} 
                    onDelete={() => remove (item.id)} 
                    onOpen={() => router.navigate(`./details/${item.id}`)}
                    /> ) }

               contentContainerStyle={{gap: 16}}
               />

        </View>
    );
}