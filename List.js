import React, {useState, useEffect} from 'react';
import {View, Text, TextInput, FlatList, Button, TouchableOpacity, StyleSheet} from 'react-native';
import itemsJson from '../../assets/items.json';
import MenuItemCard from '../components/MenuItemCard';

export default function List({navigation}){
  const [buscar,setBuscar] = useState('');
  const [lista,setLista] = useState([]);

  useEffect(()=>{
    const filtered = itemsJson.filter(i=> i.titulo.toLowerCase().includes(buscar.toLowerCase()));
    setLista(filtered);
  },[buscar]);

  return (
    <View style={{flex:1,padding:10}}>
      <TextInput placeholder="Buscar..." value={buscar} onChangeText={setBuscar} style={styles.input} />
      <FlatList
        data={lista}
        keyExtractor={i=>String(i.id)}
        renderItem={({item})=> (
          <MenuItemCard item={item} onPress={()=>navigation.push('Detail',{id:item.id})} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({input:{borderWidth:1,borderColor:'#ddd',padding:8,borderRadius:6,marginBottom:8}});
