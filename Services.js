import React from 'react';
import {View, FlatList, Text, StyleSheet, TouchableOpacity} from 'react-native';

const servicios = [
  {id:1,titulo:'Mantenimiento',descripcion:'Servicio de mantenimiento general.'},
  {id:2,titulo:'Instalación',descripcion:'Servicio de instalación especializada.'}
];

export default function Services({navigation}){
  return (
    <View style={{flex:1,padding:12}}>
      <FlatList data={servicios} keyExtractor={s=>String(s.id)} renderItem={({item})=> (
        <TouchableOpacity style={styles.row} onPress={()=>navigation.navigate('Detail',{id: item.id})}>
          <Text style={{fontWeight:'bold'}}>{item.titulo}</Text>
          <Text>{item.descripcion}</Text>
        </TouchableOpacity>
      )} />
    </View>
  );
}

const styles = StyleSheet.create({row:{backgroundColor:'#fff',padding:12,marginBottom:8,borderRadius:8}});
