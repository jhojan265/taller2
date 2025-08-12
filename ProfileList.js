import React, {useState} from 'react';
import {View, TextInput, FlatList, TouchableOpacity, Text, StyleSheet} from 'react-native';
import usuarios from '../../assets/usuarios.json';

export default function ProfileList({navigation}){
  const [buscar,setBuscar] = useState('');
  const filtered = usuarios.filter(u=> u.nombre.toLowerCase().includes(buscar.toLowerCase()));

  return (
    <View style={{flex:1,padding:12}}>
      <TextInput placeholder="Buscar usuario" value={buscar} onChangeText={setBuscar} style={styles.input} />
      <FlatList data={filtered} keyExtractor={i=>String(i.id)} renderItem={({item})=> (
        <TouchableOpacity style={styles.row} onPress={()=>navigation.navigate('ProfileDetail',{id:item.id})}>
          <Text style={{fontWeight:'bold'}}>{item.nombre}</Text>
          <Text>{item.email}</Text>
        </TouchableOpacity>
      )} />
    </View>
  );
}

const styles = StyleSheet.create({input:{borderWidth:1,borderColor:'#ddd',padding:8,borderRadius:6,marginBottom:8},row:{padding:12,backgroundColor:'#fff',marginBottom:8,borderRadius:8}});
