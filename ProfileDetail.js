import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import usuarios from '../../assets/usuarios.json';

export default function ProfileDetail({route}){
  const {id} = route.params;
  const u = usuarios.find(x=>x.id===id);
  if(!u) return <View><Text>No encontrado</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{u.nombre}</Text>
      <Text>Usuario: {u.username}</Text>
      <Text>Email: {u.email}</Text>
      <Text>Tel: {u.telefono}</Text>
    </View>
  );
}

const styles = StyleSheet.create({container:{flex:1,padding:12},name:{fontSize:20,fontWeight:'bold',marginBottom:8}});
