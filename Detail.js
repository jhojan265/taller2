import React from 'react';
import {View, Text, Image, StyleSheet, Button} from 'react-native';
import itemsJson from '../../assets/items.json';

export default function Detail({route, navigation}){
  const {id} = route.params;
  const item = itemsJson.find(x=>x.id===id);
  if(!item) return <View><Text>No encontrado</Text></View>;

  const mostrar = item.mostrarTodo;
  const texto = mostrar ? item.descripcion : (item.descripcion.slice(0,30) + (item.descripcion.length>30? '... Ver más':' '));

  return (
    <View style={{flex:1,padding:12}}>
      <Image source={{uri:item.urlImagen}} style={{width:150,height:150,borderRadius:8}} />
      <Text style={styles.title}>{item.titulo}</Text>
      <Text>{texto}</Text>
      <View style={{height:10}} />
      <Button title={mostrar? 'Ver menos' : 'Ver más'} onPress={()=>{
        item.mostrarTodo = !item.mostrarTodo;
        navigation.replace('Detail',{id:item.id});
      }} />
    </View>
  );
}

const styles = StyleSheet.create({title:{fontSize:18,fontWeight:'bold',marginVertical:8}});
