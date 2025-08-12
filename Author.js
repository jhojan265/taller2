import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';

export default function Author(){
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/jhojan.jpg')} style={styles.avatar} />
      <Text style={styles.name}>jhojan stiwar murillo cordoba</Text>
      <Text>Estudiante - ing de telecomunicaciones e informatica</Text>
      <Text>Correo: rawits1998@mail.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({container:{flex:1,alignItems:'center',justifyContent:'center'},jhojan:{width:120,height:120,borderRadius:60,marginBottom:12},name:{fontSize:20,fontWeight:'bold'}});
